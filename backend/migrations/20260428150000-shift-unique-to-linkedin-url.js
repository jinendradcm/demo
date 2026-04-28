'use strict';
const crypto = require('crypto');

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // 1. Remove the unique constraint/index on email_address if it exists
    try {
      // In MySQL, we often need to know the index name. 
      // Sequelize usually names it 'email_address' or 'contacts_email_address_unique'
      await queryInterface.removeIndex('contacts', 'email_address');
    } catch (e) {
      console.log('Index email_address not found or already removed');
    }

    // 2. Clean duplicates based on linkedin_url
    // We keep the most recently updated record (highest ID as fallback)
    console.log('Cleaning duplicate contacts based on linkedin_url...');
    await queryInterface.sequelize.query(`
      DELETE c1 FROM contacts c1
      INNER JOIN contacts c2 
      WHERE c1.id < c2.id 
        AND c1.linkedin_url = c2.linkedin_url
        AND c1.linkedin_url IS NOT NULL
    `);

    // 3. Update existing row_hash values to be based ONLY on linkedin_url
    const [contacts] = await queryInterface.sequelize.query(
      'SELECT id, linkedin_url FROM contacts WHERE linkedin_url IS NOT NULL'
    );

    for (const contact of contacts) {
      const newHash = crypto.createHash('sha1').update(contact.linkedin_url).digest('hex');
      await queryInterface.sequelize.query(
        'UPDATE contacts SET row_hash = ? WHERE id = ?',
        { replacements: [newHash, contact.id] }
      );
    }

    // 4. Ensure row_hash is unique in the DB if it wasn't already strictly enforced
    try {
      await queryInterface.addIndex('contacts', ['row_hash'], {
        unique: true,
        name: 'contacts_row_hash_unique'
      });
    } catch (e) {
      console.log('Row hash unique index already exists or could not be added');
    }

    console.log(`Cleaned duplicates and updated row_hash for ${contacts.length} contacts.`);
  },

  down: async (queryInterface, Sequelize) => {
    // 1. Remove row_hash unique index
    try {
      await queryInterface.removeIndex('contacts', 'contacts_row_hash_unique');
    } catch (e) {
      console.log('Row hash index not found or already removed');
    }

    // 2. Re-adding unique index on email_address
    try {
      await queryInterface.addIndex('contacts', ['email_address'], {
        unique: true,
        name: 'email_address'
      });
    } catch (e) {
      console.log('Could not re-add unique index on email_address - duplicates might exist');
    }
  }
};
