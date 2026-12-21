import {
  IsNotEmpty,
  IsString,
  IsInt,
  IsNumber,
  IsBoolean,
  IsOptional,
  MaxLength,
  Min,
  Max,
  IsEnum,
  IsArray
} from 'class-validator';
import { Genre } from '../entities/movie.entity.js';

export class CreateMovieDto {
  @IsNotEmpty()
  @IsString()
  @MaxLength(128)
  title!: string;

  @IsArray()
  @IsOptional()
  @IsEnum(Genre, { each: true })
  genre?: Genre[]

  @IsInt()
  @Min(1888)
  @Max(2100)
  releaseYear!: number;

  @IsOptional()
  @IsString()
  description?: string;

  @IsOptional()
  @IsBoolean()
  isPublic?: boolean;

  @IsOptional()
  @IsNumber({ maxDecimalPlaces: 1 })
  @Min(0)
  @Max(10)
  rating?: number;
}