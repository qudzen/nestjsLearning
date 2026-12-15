import { Optional } from "@nestjs/common"
import { IsWithoutSpaces } from "../decorators/IsWithoutSpaces.decorator.js"
import { IsArray, IsInt, IsNotEmpty, IsOptional, IsPositive, IsString, Length, IsEnum } from "class-validator"

export enum TaskEnum{
  WORK = "work", 
  STUDY = "study",
  HOME = "home"
}

export class newClassDto{
  @IsString()
  @IsNotEmpty()
  @IsWithoutSpaces()
  @Length(5, 20)
  title: string
  isCompleted: boolean
  @IsOptional()
  @IsInt()
  @IsPositive()
  priority: number

  @Optional()
  @IsArray()
  @IsEnum(TaskEnum, {each: true, message: "Каждый элемент должен быть строкой"})
  tags: TaskEnum[]
}