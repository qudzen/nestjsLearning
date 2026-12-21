import { Injectable, NotFoundException } from '@nestjs/common';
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
    return await this.movieRepository.find({
      where: {
        isPublick: true,
      }
    });
  }

  async findById(id: number): Promise<Movie>{
    const film = await this.movieRepository.findOne({ 
      where:{
        id: id
      }
    })
    if (!film) {
      throw new NotFoundException ("Фильм не найден")
    }
    return film
  }

  async create(dto:CreateMovieDto):Promise<Movie>{
    const movie = this.movieRepository.create(dto)
    return await this.movieRepository.save(movie)
  }

  async update(id: number, dto: UpdateMovieDto): Promise<Movie> {
    const film = await this.findById(id)
    Object.assign(film, dto)
    return this.movieRepository.save(film)
  }

  async deleteFilm(id: number): Promise<number> {
    const film = await this.findById(id)
    await this.movieRepository.remove(film)
    return film.id
  }
}
