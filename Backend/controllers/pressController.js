const Press = require("../models/Press");
const response = require("../utils/responseHandler");

/* GET PRESS RELEASES (Newest First) */
exports.getPress = async (req, res) => {

  try {

    const press = await Press.find().sort({ date: -1 });

    response.success(res, press);

  } catch (error) {

    response.error(res, "Failed to fetch press releases");

  }

};