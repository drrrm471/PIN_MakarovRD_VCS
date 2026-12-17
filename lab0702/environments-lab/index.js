const express = require('express');
const app = express();
const version = process.env.APP_VERSION || require('./package.json').version;
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    message: 'Hello from GitLab Environments!',
    environment: process.env.ENVIRONMENT || 'development',
    version
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'healthy' });
});

app.get('/version', (req, res) => {
  res.json({ version });
});

if (require.main === module) {
  app.listen(port, () => {
    console.log(`App running on port ${port}`);
  });
}

module.exports = app;
