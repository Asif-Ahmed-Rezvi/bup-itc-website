module.exports = {
  PORT: process.env.PORT || 3000,
  MONGODB_URI: process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/bup_itc",
  JWT_SECRET: process.env.JWT_SECRET || "supersecretkey"
};
