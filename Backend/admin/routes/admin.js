const express = require("express");
const router = express.Router();

const adminController = require("../controllers/adminController");

/*
  POST /admin/login
  Admin authentication
*/
router.post("/login", adminController.login);

module.exports = router;