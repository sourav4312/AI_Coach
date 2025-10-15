const express = require('express');
const cors = require('cors'); // Import the CORS middleware
const app = express();

app.use(cors()); // Use the CORS middleware


const port = process.env.PORT || 3000;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

app.get('/test', (req, res) => {
  res.send('Hello World!');
});
