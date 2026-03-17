import { Router } from "express";
import { getExamples, createExample } from "../controllers/exampleController.js";

const router = Router();

router.route("/").get(getExamples).post(createExample);

export default router;
