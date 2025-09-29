import express from "express";
import { getALLBruxos, getBruxosByid, createBruxo, deleteBruxo, updateBruxo } from "../controllers/bruxoscontroller.js";

const router = express.Router();

router.get("/",getALLBruxos);
router.get("/:id",getBruxosByid)
router.post("/",createBruxo)
router.delete("/:id",deleteBruxo)
router.put("/:id",updateBruxo)

export default router;