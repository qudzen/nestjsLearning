import { Injectable } from '@nestjs/common';
import { CreateMovieDto } from './dto/create-movie.dto.js';
import { UpdateMovieDto } from './dto/update-movie.dto.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Movie } from './entities/movie.entity.js';
import { Repository } from 'typeorm';

@Injectable()
export class MovieService {
  constructor(
    @InjectRepository(Movie)
    private readonly movieRepository: Repository<Movie>,
  ) {}

  async findAll():Promise<Movie[]> {
    return await this.movieRepository.find();
  }

  async create(dto:CreateMovieDto):Promise<Movie>{
    const movie = this.movieRepository.create(dto)
    return await this.movieRepository.save(movie)
  }
}
