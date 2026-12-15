import { newClassDto } from './dto/new-task.dto.js';
import { Injectable, NotFoundException } from '@nestjs/common';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { title } from 'process';

@Injectable()
export class TaskService {
  private tasks = [
    {
        id: 1,
        title: 'learn nestJs',
        isCompleted: false,
      },
      {
        id: 2,
        title: 'build API',
        isCompleted: true,
      }
  ]


  findAll() {
    return this.tasks
  }

  findById(id: number) {
    const task = this.tasks.find(t => t.id === id)
    if (!task){
      throw new NotFoundException ('Не существует задачи с таким id') 
    }
    return task
  }

  create(body: newClassDto){
    const newId = this.tasks.length + 1

    const newTask = {
      id: newId,
      title: body.title,
      isCompleted: body.isCompleted,
      priority: body.priority,
      tags: body.tags
    }
    this.tasks.push(newTask)
    return newTask
  }

  update(id: number, dto: UpdateTaskDto) {
    const {title,   isCompleted} = dto

    const task = this.findById(id)

    task.title = title
    task.isCompleted = isCompleted

    return task
  }
}
