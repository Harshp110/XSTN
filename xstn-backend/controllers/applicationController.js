const Application = require("../models/Application");

exports.createApplication = async (req, res) => {
  try {
    const newApplication = new Application(req.body);
    await newApplication.save();

    res.status(201).json({
      success: true,
      message: "Application submitted successfully 🚀",
      data: newApplication
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: applications.length,
      data: applications
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
exports.updateApplicationStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const application = await Application.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Application status updated",
      data: application
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
