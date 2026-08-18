import { registerEnumType } from "type-graphql";

export enum TransactionType {
  INCOME = "INCOME",
  EXPENSE = "EXPENSE",
}

export enum CategoryColor {
  GREEN = "GREEN",
  BLUE = "BLUE",
  PURPLE = "PURPLE",
  PINK = "PINK",
  RED = "RED",
  ORANGE = "ORANGE",
  YELLOW = "YELLOW",
}

registerEnumType(TransactionType, {
  name: "TransactionType",
  description: "Tipo da transação: entrada (INCOME) ou saída (EXPENSE)",
});

registerEnumType(CategoryColor, {
  name: "CategoryColor",
  description: "Cores disponíveis para categorias",
});
