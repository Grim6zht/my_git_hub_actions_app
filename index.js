const express = require('express');
const server = express();

server.get('/', (_req, res) => {
  res.send('Hello World!');
});

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = server;