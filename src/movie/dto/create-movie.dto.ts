import { IsNotEmpty, IsNumber, IsString, Max, Min } from "class-validator"

export class CreateMovieDto {
  @IsNotEmpty()
  @IsString()
  title: string
  @IsNotEmpty()
  @IsNumber()
  releaseYear: number

}
