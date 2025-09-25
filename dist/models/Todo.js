"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Todo = void 0;
const sequelize_1 = require("sequelize");
const db_1 = require("../instances/db");
exports.Todo = db_1.sequelize.define("Todo", {
    id: {
        primaryKey: true,
        autoIncrement: true,
        type: sequelize_1.DataTypes.INTEGER,
    },
    title: {
        type: sequelize_1.DataTypes.STRING(255),
        allowNull: false,
        validate: {
            notEmpty: { msg: "title não pode ser vazio" },
            len: { args: [1, 255], msg: "title deve ter até 255 chars" },
        },
        set(value) {
            // @ts-ignore - setter dinâmico do Sequelize
            this.setDataValue("title", typeof value === "string" ? value.trim() : value);
        },
    },
    done: {
        type: sequelize_1.DataTypes.BOOLEAN,
        defaultValue: false,
        allowNull: false,
    },
}, {
    tableName: "todos",
    timestamps: false,
});
