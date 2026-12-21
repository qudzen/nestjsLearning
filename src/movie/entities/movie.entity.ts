import {
  Column,
  Entity,
  PrimaryGeneratedColumn,
  CreateDateColumn,
} from 'typeorm';

@Entity({ name: 'movies' })
export class Movie {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column()
  title!: string;
  
  @Column({default: false})
  isPublick: boolean

  @Column()
  releaseYear!: number;

  @CreateDateColumn()
  createdAt: Date;
}
