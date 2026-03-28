import Volunteer from "../models/Volunteer.js";
import Request from "../models/Request.js";

// Create volunteer profile
export const createVolunteerProfile = async (req, res) => {
  try {

    const volunteer = await Volunteer.create({
      user: req.user._id,
      fullName: req.body.fullName,
      phone: req.body.phone,
      location: req.body.location,
      skills: req.body.skills,
      availability: req.body.availability,
      transport: req.body.transport
    });

    res.status(201).json(volunteer);

  } catch (error) {

    res.status(500).json({
      message: "Error creating volunteer profile"
    });

  }
};

// Get all volunteers
export const getAllVolunteers = async (req, res) => {

  try {

    const volunteers = await Volunteer.find().populate("user","name email");

    res.json(volunteers);

  } catch (error) {

    res.status(500).json({
      message: "Server error"
    });

  }

};


export const getMyTasks = async (req, res) => {

  try {

    const tasks = await Request.find({
      assignedVolunteer: req.user._id
    });

    res.json(tasks);

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};
export const acceptTask = async (req, res) => {
  try {

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.status = "in-progress";   // 🔥 update status

    await request.save();

    res.json({ message: "Task accepted" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};