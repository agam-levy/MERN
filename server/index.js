import express from 'express';

const app = express();
const PORT = process.env.PORT || 5000;

// basic middleware
app.use(express.json());

// health check route
app.get('/health', (req, res) => {
  res.status(200).send('Server is running');
});

// start server
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
