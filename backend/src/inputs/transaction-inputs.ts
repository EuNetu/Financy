import { ArgsType, Field, ID, InputType, Int } from "type-graphql";
import { TransactionType } from "../models/enums";

@InputType()
export class CreateTransactionInput {
  @Field(() => String)
  description: string;

  @Field(() => Date)
  date: Date;

  @Field(() => Int)
  amountInCents: number;

  @Field(() => TransactionType)
  type: TransactionType;

  @Field(() => ID)
  categoryId: string;
}

@InputType()
export class UpdateTransactionInput {
  @Field(() => String, { nullable: true })
  description?: string;

  @Field(() => Date, { nullable: true })
  date?: Date;

  @Field(() => Int, { nullable: true })
  amountInCents?: number;

  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType;

  @Field(() => ID, { nullable: true })
  categoryId?: string;
}

@ArgsType()
export class TransactionsArgs {
  @Field(() => Int, { defaultValue: 1 })
  page: number;

  @Field(() => Int, { defaultValue: 10 })
  perPage: number;

  @Field(() => String, { nullable: true })
  search?: string;

  @Field(() => TransactionType, { nullable: true })
  type?: TransactionType;

  @Field(() => ID, { nullable: true })
  categoryId?: string;

  @Field(() => Int, { nullable: true })
  month?: number;

  @Field(() => Int, { nullable: true })
  year?: number;
}
