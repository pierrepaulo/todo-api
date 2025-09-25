import { Request, Response } from "express";
import { Todo } from "../models/Todo";

const isNonEmptyString = (v: unknown) =>
  typeof v === "string" && v.trim().length > 0;

export async function list(_req: Request, res: Response) {
  const items = await Todo.findAll({ order: [["id", "ASC"]] });
  res.json(items);
}

export async function getById(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id inválido" });
  }
  const item = await Todo.findByPk(id);
  if (!item) return res.status(404).json({ error: "Todo não encontrado" });
  return res.json(item);
}

export async function create(req: Request, res: Response) {
  const { title, done } = req.body ?? {};
  if (!isNonEmptyString(title)) {
    return res.status(400).json({ error: "title é obrigatório" });
  }
  const created = await Todo.create({
    title: String(title).trim(),
    done: Boolean(done ?? false),
  });
  return res.status(201).json(created);
}

export async function update(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id inválido" });
  }
  const { title, done } = req.body ?? {};
  if (!isNonEmptyString(title) || typeof done !== "boolean") {
    return res
      .status(400)
      .json({ error: "title (string) e done (boolean) são obrigatórios" });
  }
  const item = await Todo.findByPk(id);
  if (!item) return res.status(404).json({ error: "Todo não encontrado" });

  item.title = String(title).trim();
  item.done = Boolean(done);
  await item.save();

  return res.json(item);
}

export async function toggleDone(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id inválido" });
  }
  const item = await Todo.findByPk(id);
  if (!item) return res.status(404).json({ error: "Todo não encontrado" });
  item.done = !item.done;
  await item.save();
  return res.json(item);
}

export async function remove(req: Request, res: Response) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "id inválido" });
  }
  const deleted = await Todo.destroy({ where: { id } });
  if (!deleted) return res.status(404).json({ error: "Todo não encontrado" });
  return res.status(204).send();
}
