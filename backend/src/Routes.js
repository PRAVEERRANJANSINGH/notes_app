import express from "express";
import {
  getNotes,
  createNote,
  updateNote,
  deleteNote,
  getNotesById
} from "./controller.js";

const router = express.Router();

router.get("/", getNotes);
router.get("/:id",getNotesById);
router.post("/", createNote);
router.put("/:id", updateNote);
router.delete("/:id", deleteNote);



export default router;
