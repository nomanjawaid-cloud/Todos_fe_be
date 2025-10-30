import { DataTypes } from "sequelize";
import sanitizeHtml from "sanitize-html";

export const createTodoModel = (sequelize) => {
  const Todo = sequelize.define("todos", {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    details: {
      type: DataTypes.TEXT,
      defaultValue: "",
      allowNull: false,
      set(value) {
        if (value) {
          this.setDataValue(
            "details",
            sanitizeHtml(value, {
              allowedTags: sanitizeHtml.defaults.allowedTags.concat([
                "h1",
                "h2",
                "h3",
                "img",
                "span",
                "p",
                "br",
                "strong",
                "em",
                "u",
              ]),
              allowedAttributes: {
                a: ["href", "target"],
                img: ["src", "alt"],
                "*": ["class", "style"],
              },
            })
          );
        } else {
          this.setDataValue("details", "");
        }
      },
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: "users",
        key: "id",
      },
    },
  });

  return Todo;
};
