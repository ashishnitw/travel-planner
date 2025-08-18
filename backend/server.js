import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("MongoDB connected"))
  .catch(err => console.log(err));

// Simple route
app.get("/", (req, res) => {
  res.send("Hello from MERN + Tailwind backend 🚀");
});

const PORT = process.env.SERVER_PORT || 8000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
