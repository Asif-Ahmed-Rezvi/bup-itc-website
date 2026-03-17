const Executive = require("../models/Executive");
const response = require("../utils/responseHandler");

exports.getExecutives = async (req, res) => {
  try {
    const executives = await Executive.find();

    response.success(res, executives);

  } catch (error) {

    response.error(res, error.message || "Failed to fetch executives");

  }
};