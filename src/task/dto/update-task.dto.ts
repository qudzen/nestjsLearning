import { IsBoolean, IsNotEmpty, IsString, Length } from "class-validator"

export class UpdateTaskDto{
  @IsString({message: "Тайтл должен быть строкой"})
  @IsNotEmpty()
  @Length(2, 20)
  title: string
  @IsBoolean()
  isCompleted: boolean
}