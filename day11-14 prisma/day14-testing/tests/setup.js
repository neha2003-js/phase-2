const { execSync } = require('child_process');
module.exports = () => {
  require('./env');
  execSync('npx prisma db push --skip-generate', { stdio: 'inherit' });
};
