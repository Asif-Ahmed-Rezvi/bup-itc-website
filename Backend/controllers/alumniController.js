const Alumni = require("../models/Alumni");
const response = require("../utils/responseHandler");

exports.getAlumni = async (req, res) => {

  try {

    const alumni = await Alumni.find().sort({ batch: -1 });

    response.success(res, alumni);

  } catch (error) {

    response.error(res, "Failed to fetch alumni");

  }

};