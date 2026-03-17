const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const eventsRoutes = require("./routes/events");
const pressRoutes = require("./routes/press");
const executivesRoutes = require("./routes/executives");
const alumniRoutes = require("./routes/alumni");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Connect to MongoDB */
connectDB();

/* API Routes */
app.use("/api/events", eventsRoutes);
app.use("/api/press", pressRoutes);
app.use("/api/executives", executivesRoutes);
app.use("/api/alumni", alumniRoutes);

/* Health check route */
app.get("/", (req, res) => {
  res.send("BUP ITC Backend Running");
});

/* Handle unknown routes */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route not found"
  });
});

/* Start server */
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});