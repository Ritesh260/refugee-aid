import express from "express";
 import { protect } from "../middleware/authMiddleware.js";
import {
  getAllUsers,
  getAllRequests,
  assignVolunteer,
} from "../controllers/adminController.js";

const router = express.Router();

router.get("/users", getAllUsers);
router.get("/requests", getAllRequests);
router.put("/assign/:id", assignVolunteer);
router.put("/assign/:id", protect, assignVolunteer);
export default router;