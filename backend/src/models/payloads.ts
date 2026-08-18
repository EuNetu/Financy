import { Field, ID, Int, ObjectType } from "type-graphql";
import { User } from "./user";
import { Transaction } from "./transaction";
import { CategoryColor } from "./enums";

@ObjectType()
export class AuthPayload {
  @Field(() => String)
  token: string;

  @Field(() => User)
  user: User;
}

@ObjectType()
export class TransactionsPayload {
  @Field(() => [Transaction])
  items: Transaction[];

  @Field(() => Int)
  totalCount: number;

  @Field(() => Int)
  page: number;

  @Field(() => Int)
  perPage: number;

  @Field(() => Int)
  totalPages: number;
}

@ObjectType()
export class CategorySummary {
  @Field(() => ID)
  categoryId: string;

  @Field(() => String)
  title: string;

  @Field(() => String)
  icon: string;

  @Field(() => CategoryColor)
  color: CategoryColor;

  @Field(() => Int)
  transactionCount: number;

  @Field(() => Int)
  totalInCents: number;
}

@ObjectType()
export class DashboardPayload {
  @Field(() => Int)
  balanceInCents: number;

  @Field(() => Int)
  monthIncomeInCents: number;

  @Field(() => Int)
  monthExpenseInCents: number;

  @Field(() => [Transaction])
  recentTransactions: Transaction[];

  @Field(() => [CategorySummary])
  categorySummaries: CategorySummary[];
}
