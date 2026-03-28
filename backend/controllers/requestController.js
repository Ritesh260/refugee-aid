import Request from "../models/Request.js";

export const createRequest = async (req, res) => {
  try {
    const request = await Request.create({
      user: req.user._id,
      helpType: req.body.helpType,
      urgency: req.body.urgency,
      description: req.body.description,
      contact: req.body.contact,
      status: "pending",
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};