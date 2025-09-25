import { DataTypes, Model } from "sequelize";
import { sequelize } from "../instances/db";

export interface TodoInstance extends Model {
  id: number;
  title: string;
  done: boolean;
}

export const Todo = sequelize.define<TodoInstance>(
  "Todo",
  {
    id: {
      primaryKey: true,
      autoIncrement: true,
      type: DataTypes.INTEGER,
    },
    title: {
      type: DataTypes.STRING(255),
      allowNull: false,
      validate: {
        notEmpty: { msg: "title não pode ser vazio" },
        len: { args: [1, 255], msg: "title deve ter até 255 chars" },
      },
      set(value: string) {
        this.setDataValue(
          "title",
          typeof value === "string" ? value.trim() : value
        );
      },
    },
    done: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
      allowNull: false,
    },
  },
  {
    tableName: "todos",
    timestamps: false,
  }
);
