import { Field, ID, Int, ObjectType } from "type-graphql";
import { Category } from "./category";
import { TransactionType } from "./enums";

@ObjectType()
export class Transaction {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  description: string;

  @Field(() => Date)
  date: Date;

  @Field(() => Int)
  amountInCents: number;

  @Field(() => TransactionType)
  type: TransactionType;

  @Field(() => Category)
  category: Category;

  @Field(() => Date)
  createdAt: Date;
}
