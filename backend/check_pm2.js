const { execSync } = require('child_process');

try {
  const output = execSync('docker exec dcm_backend pm2 jlist').toString();
  const apps = JSON.parse(output);
  const summary = apps.map(app => ({
    name: app.name,
    status: app.pm2_env.status,
    unstable_restarts: app.pm2_env.unstable_restarts,
    restart_time: app.pm2_env.restart_time,
    pid: app.pid
  }));
  console.log(JSON.stringify(summary, null, 2));
} catch (err) {
  console.error(err);
}
