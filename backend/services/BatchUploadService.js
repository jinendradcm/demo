const fs = require('fs');
const path = require('path');
const csv = require('fast-csv');
const pool = require('../config/dbPool');
const redisClient = require('../config/redis');
const { logActivity, updateActivityLog } = require('../utils/logHelper');
const { queueSyncTask } = require('../services/esSync');

const BATCH_SIZE = 5000;
const ES_CHUNK_SIZE = 5000;
const ES_CONCURRENCY = 5;

class BatchUploadService {
    /**
     * Process a CSV file for upload with logging and batching.
     */
    static async uploadCSV({
        user,
        file,
        tableName,
        parseRowFn,
        validationSchema,
        actionType = 'insert'
    }) {
        if (!file) throw new Error('CSV file is required');

        const filePath = path.resolve(file.path);
        const fileName = file.originalname;
        const fileType = path.extname(fileName).slice(1);
        const userId = user?.id || 0;

        // Create initial log
        const logId = await logActivity({
            userId,
            fileName,
            fileType,
            uploadType: tableName,
            actionType,
            status: 'processing',
            filePath,
            relatedType: 'upload',
            eventType: 'uploaded'
        });

        const redisKey = `upload_progress:${userId}:${tableName}`;
        await redisClient.set(redisKey, 0);

        let batch = [];
        let totalInserted = 0;
        let rowCount = 0;
        let errorCount = 0;
        const errors = [];

        try {
            const stream = fs.createReadStream(filePath).pipe(csv.parse({ headers: true, ignoreEmpty: true }));

            for await (const row of stream) {
                rowCount++;
                try {
                    const obj = await parseRowFn(row);

                    // Validate if schema provided
                    if (validationSchema) {
                        const validation = validationSchema.safeParse(obj);
                        if (!validation.success) {
                            errorCount++;
                            if (errors.length < 10) { // Limit error log size
                                console.error(`[Validation Error] Row ${rowCount}:`, JSON.stringify(validation.error.format(), null, 2));
                                errors.push({ row: rowCount, errors: validation.error.format() });
                            }
                            continue; // Skip invalid row
                        }
                    }

                    batch.push(obj);

                    if (batch.length >= BATCH_SIZE) {
                        totalInserted += await this.processBatch(tableName, batch, redisKey);
                        batch = [];
                    }
                } catch (rowErr) {
                    console.error(`Error parsing row ${rowCount}:`, rowErr.message);
                    errorCount++;
                }
            }

            if (batch.length > 0) {
                totalInserted += await this.processBatch(tableName, batch, redisKey);
            }

            // Update log after success
            await updateActivityLog(logId, {
                total_records: rowCount,
                valid_records: totalInserted,
                duplicate_records: rowCount - totalInserted - errorCount,
                status: 'completed',
                event_type: 'inserted',
                message: errorCount > 0 ? `Completed with ${errorCount} validation errors.` : 'Upload successful.'
            });

            console.log(`[BatchUpload] Successfully processed ${rowCount} rows for ${tableName}. (Inserted: ${totalInserted})`);

            return {
                success: true,
                totalInserted,
                rowCount,
                errorCount,
                validationErrors: errors, // Include sample errors
                logId
            };

        } catch (err) {
            console.error(`Upload ${tableName} Error:`, err);
            if (logId) {
                await updateActivityLog(logId, {
                    status: 'failed',
                    error_message: err.message,
                    event_type: 'failed'
                });
            }
            throw err;
        }
    }

    /**
     * Insert a batch of records into the database and sync to ES.
     */
    static async processBatch(tableName, batch, redisKey) {
        if (!batch.length) return 0;

        const now = new Date();
        batch.forEach(row => {
            if (!row.created_at) row.created_at = now;
            if (!row.updated_at) row.updated_at = now;
        });

        const cols = Object.keys(batch[0]);
        const placeholders = "(" + cols.map(() => "?").join(",") + ")";
        const values = batch.flatMap(obj => cols.map(c => obj[c]));

        let query = `INSERT INTO ${tableName} (${cols.join(",")}) VALUES ${batch.map(() => placeholders).join(",")}`;
        
        if (tableName === 'companies' || tableName === 'contacts') {
            const updateCols = cols.filter(c => c !== 'id' && c !== 'row_hash');
            const updateSql = updateCols.map(c => `\`${c}\` = VALUES(\`${c}\`)`).join(",");
            query += ` ON DUPLICATE KEY UPDATE ${updateSql}`;
        }

        const [result] = await pool.query(query, values);

        // NOTE: MySQL's affectedRows returns 2 for an update with ON DUPLICATE KEY UPDATE.
        // We use batch.length to report the actual number of CSV rows processed.
        const processedCount = batch.length;

        if (processedCount > 0) {
            // Fetch the most recently touched rows to sync with ES in background.
            // Note: This assumes new records or recently updated records are at the end, 
            // which is a heuristic and might need refinement for large updates.
            const [rows] = await pool.query(
                `SELECT * FROM ${tableName} ORDER BY updated_at DESC LIMIT ?`,
                [processedCount]
            );

            // Queue for async indexing
            if (rows.length > 0) {
                await queueSyncTask(tableName, rows);
            }
        }

        if (redisKey) {
            await redisClient.incrby(redisKey, processedCount);
        }

        return processedCount;
    }
}

module.exports = BatchUploadService;
