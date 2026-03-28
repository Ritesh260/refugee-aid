import User from "../models/User.js";
import Request from "../models/Request.js";

// Get all users
export const getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

// Get all requests
export const getAllRequests = async (req, res) => {
  const requests = await Request.find()
    .populate("user", "name email")
    .populate("assignedVolunteer", "name email");

  res.json(requests);
};

// Assign volunteer


export const assignVolunteer = async (req, res) => {

  try {

    const { volunteerId } = req.body;

    const request = await Request.findById(req.params.id);

    if (!request) {
      return res.status(404).json({ message: "Request not found" });
    }

    request.assignedVolunteer = volunteerId;
    request.status = "assigned";

    await request.save();

    res.json({ message: "Volunteer assigned successfully" });

  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }

};