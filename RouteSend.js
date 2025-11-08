const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World');
});

app.listen(port, async () => {
  console.log(`Server listening on port ${port}`);

  // Dynamically import 'open' since it's an ES module
  const open = (await import('open')).default;
  open(`http://localhost:${port}`);
});
