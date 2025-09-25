import { Router } from "express";
import * as TodoController from "../controllers/todoController";

export const router = Router();

router.get("/todos", TodoController.list);
router.get("/todos/:id", TodoController.getById);
router.post("/todos", TodoController.create);
router.put("/todos/:id", TodoController.update);
router.patch("/todos/:id/done", TodoController.toggleDone);
router.delete("/todos/:id", TodoController.remove);
