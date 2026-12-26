import { text } from 'stream/consumers';
import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
  OneToMany,
} from 'typeorm';
import { Review } from '../../review/entity/review.entity.js';

export enum Genre {
  DRAMA = 'drama',
  HOROR = 'horor',
  KOMEDIA = 'komedia',
}

@Entity({ name: 'movies' })
export class Movie {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({
    type: 'varchar',
    length: 128,
  })
  title!: string;

  @Column({
    type: 'enum',
    enum: Genre,
    array: true,
    default: [Genre.KOMEDIA],
  })
  genre: Genre[];

  @Column({
    type: 'text',
    nullable: true,
  })
  description: string;

  @Column({
    type: 'boolean',
    default: false,
  })
  isPublic: boolean;

  @Column({
    unsigned: true,
  })
  releaseYear!: number;

  @Column({
    type: 'decimal',
    precision: 3,
    scale: 1,
    default: 0.0,
  })
  rating: number;

  @OneToMany(() => Review, (review: Review) => review.movie)
  reviews!: Review[];

  @CreateDateColumn()
  createdAt: Date;
}
