import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { MovieService } from './movie.service.js';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { UpdateMovieDto } from './dto/update-movie.dto.js';

@Controller('movie')
export class MovieController {
  constructor(private readonly movieService: MovieService) {}
  @Get()
  async findAll() {
    return this.movieService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: number) {
    return this.movieService.findById(+id);
  }

  @Post()
  async create(@Body() dto: CreateMovieDto) {
    return this.movieService.create(dto);
  }
}
