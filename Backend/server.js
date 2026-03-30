const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

/* Public routes */
const eventsRoutes = require("./routes/events");
const pressRoutes = require("./routes/press");
const executivesRoutes = require("./routes/executives");
const alumniRoutes = require("./routes/alumni");

/* Public API routes */
const registrationRoutes = require("./routes/registration");
const settingsRoutes = require("./routes/settings");

/* Admin authentication route */
const adminRoutes = require("./routes/admin");

/* Admin feature routes */
const adminRegistrationsRoutes = require("./admin/routes/adminRegistrations");

const app = express();

/* Middleware */
app.use(cors());
app.use(express.json());

/* Connect MongoDB */
connectDB();

/* Public API routes */
app.use("/api/events", eventsRoutes);
app.use("/api/press", pressRoutes);
app.use("/api/executives", executivesRoutes);
app.use("/api/alumni", alumniRoutes);

app.use("/api/registration", registrationRoutes);
app.use("/api/settings", settingsRoutes);

/* Admin login route */
app.use("/admin", adminRoutes);

/* Admin protected routes */
app.use("/admin/registrations", adminRegistrationsRoutes);

/* Health check */
app.get("/", (req, res) => {
  res.send("BUP ITC Backend Running");
});

/* 404 handler */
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