import express from "express";
import path from 'path';
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/mongodb.js";
import userRoutes from './routes/user-routes.js'
import { errorHandler, notFound } from "./middleware/errorMiddleware.js";

dotenv.config();

connectDB(); // Connect to MongoDB
const PORT = process.env.SERVER_PORT || 8000;
const app = express();

console.log('NODE_ENV:', process.env.NODE_ENV);

app.use(cors());
app.use(express.json());

app.use('/api/users', userRoutes);

if (process.env.NODE_ENV === 'production') {
  // Since we are using ES modules (import syntax), Node doesn’t provide __dirname by default. You fixed it with:
  const __dirname = path.resolve();

  // set static folder
  app.use(express.static(path.join(__dirname, '/frontend/dist')));

  // any route that is not api will be redirected to index.html
  app.get('/', (req, res) => 
    res.sendFile(path.resolve(__dirname, 'frontend', 'dist', 'index.html'))
  );
} else {
  app.get('/', (req, res) => {
    res.send('API is running...');
  });
}

app.use(notFound);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
});
