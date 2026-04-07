import { Router } from "express";
import { cancelRegistration, getAllRegistrations } from "../controllers/registrationController";

const router = Router();

router.get("/", getAllRegistrations);
router.delete("/:id", cancelRegistration);

export default router;
