// import express from "express";
// import cors from "cors";
// import mongoose from "mongoose";
// import { configDotenv } from "dotenv";
// import leadRoutes from "./models/routes/leadRoutes.js";

// const app = express();
// const PORT = process.env.PORT || 5000;



// configDotenv(); // load .env



// // Middlewares
// app.use(cors());
// app.use(express.json());

// app.use("/api/leads", leadRoutes);

// // Test route
// app.get("/", (req, res) => {
//   res.send("API running");
// });

// // Connect to MongoDB and then start server
// async function startServer() {
//   try {
//     console.log("MONGO_URI is:", process.env.MONGO_URI);

//     await mongoose.connect(process.env.MONGO_URI, {
//       // these options are optional in latest mongoose, can be omitted
//     });
//     console.log("MongoDB connected");

//     app.listen(PORT, () => {
//       console.log(`Server running on port ${PORT}`);
//     });
//   } catch (err) {
//     console.error("MongoDB connection error:", err.message);
//     process.exit(1);
//   }
// }

// startServer();


import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import leadRoutes from "./models/routes/leadRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

let isConnected = false;
const connectDB = async () => {
  if (isConnected) return;
  await mongoose.connect(process.env.MONGO_URI);
  isConnected = true;
};

connectDB();

app.use("/api/leads", leadRoutes);

app.get("/api/test", (req, res) => {
  res.send("Backend working");
});

export default app;
