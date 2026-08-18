import { Field, ID, ObjectType } from "type-graphql";
import { CategoryColor } from "./enums";

@ObjectType()
export class Category {
  @Field(() => ID)
  id: string;

  @Field(() => String)
  title: string;

  @Field(() => String, { nullable: true })
  description: string | null;

  @Field(() => String)
  icon: string;

  @Field(() => CategoryColor)
  color: CategoryColor;

  @Field(() => Date)
  createdAt: Date;
}
