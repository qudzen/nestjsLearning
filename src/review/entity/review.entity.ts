import { text } from 'stream/consumers';
import { Column, Entity, CreateDateColumn, ManyToOne, JoinColumn, PrimaryGeneratedColumn } from "typeorm";
import { Movie } from '../../movie/entities/movie.entity.js';
import type { Relation } from 'typeorm';

@Entity({name: 'review'})
export class Review{
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({
    type: 'text',
    nullable: false
  })
  text: string

  @Column({
    type: 'decimal',
    precision: 3,
    scale: 1,
    default: 0.0
  })
  rating: number

  @Column()
  autor: string

  @Column({
    name: 'movieId',
    type: 'uuid'
  })
  movieId: string

  @ManyToOne(() => Movie, (movie: Movie) => movie.reviews)
  @JoinColumn({name: 'movieId'})
  movie!: Relation<Movie>

  @CreateDateColumn()
  createdAt: Date
}