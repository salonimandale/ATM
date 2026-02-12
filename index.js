// const http = require("http");


// const server = http.createServer((req, res) => {
//  res.write("Hello Saloni! Node.js is running 🚀");
//  res.end();
// });


// server.listen(3000, () => {
//  console.log("Server running at http://localhost:3000");
// });

import express from "express";
import mongoose from "mongoose";
import accountRoute from "./routes/accountRoute.js";

const app = express();

// middleware
app.use(express.json());

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/atm")
  .then(() => console.log("MongoDB connected successfully ✅"))
  .catch((err) => console.log("Could not connect MongoDB", err));

// test route
app.get("/", (req, res) => {
  res.send("Hello Siddhi, Express.js is running 🚀");
});

// routes
app.use("/api", accountRoute);

// server
app.listen(3000, () => {
  console.log("Server is running at http://localhost:3000");
});