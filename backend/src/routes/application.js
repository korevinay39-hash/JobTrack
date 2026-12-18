import express from "express";

import {
    getApplications,
    getApplication,
    createApplication,
    updateApplication,
    deleteApplication
} from "../controllers/applicationController.js";

import validateObjectId from "../middleware/validateObjectId.js";
import { validateApplication } from "../validators/applicationValidator.js";

const router = express.Router();

router.route("/")
    .get(getApplications)
    .post(validateApplication, createApplication);

router.route("/:id")
    .get(validateObjectId, getApplication)
    .put(validateObjectId, validateApplication, updateApplication)
    .delete(validateObjectId, deleteApplication);

export default router;