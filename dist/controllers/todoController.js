"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.list = list;
exports.getById = getById;
exports.create = create;
exports.update = update;
exports.toggleDone = toggleDone;
exports.remove = remove;
const Todo_1 = require("../models/Todo");
// helpers simples de validação
const isNonEmptyString = (v) => typeof v === "string" && v.trim().length > 0;
async function list(_req, res) {
    const items = await Todo_1.Todo.findAll({ order: [["id", "ASC"]] });
    res.json(items);
}
async function getById(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id inválido" });
    }
    const item = await Todo_1.Todo.findByPk(id);
    if (!item)
        return res.status(404).json({ error: "Todo não encontrado" });
    return res.json(item);
}
async function create(req, res) {
    const { title, done } = req.body ?? {};
    if (!isNonEmptyString(title)) {
        return res.status(400).json({ error: "title é obrigatório" });
    }
    const created = await Todo_1.Todo.create({
        title: String(title).trim(),
        done: Boolean(done ?? false),
    });
    return res.status(201).json(created);
}
async function update(req, res) {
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
    const item = await Todo_1.Todo.findByPk(id);
    if (!item)
        return res.status(404).json({ error: "Todo não encontrado" });
    item.title = String(title).trim();
    item.done = Boolean(done);
    await item.save();
    return res.json(item);
}
async function toggleDone(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id inválido" });
    }
    const item = await Todo_1.Todo.findByPk(id);
    if (!item)
        return res.status(404).json({ error: "Todo não encontrado" });
    item.done = !item.done;
    await item.save();
    return res.json(item);
}
async function remove(req, res) {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
        return res.status(400).json({ error: "id inválido" });
    }
    const deleted = await Todo_1.Todo.destroy({ where: { id } });
    if (!deleted)
        return res.status(404).json({ error: "Todo não encontrado" });
    return res.status(204).send();
}
