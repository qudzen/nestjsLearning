import { Controller, Get, Param, Put, Body, Post } from '@nestjs/common';
import { TaskService } from './task.service.js';
import { UpdateTaskDto } from './dto/update-task.dto.js';
import { newClassDto } from './dto/new-task.dto.js';


@Controller('task')
export class TaskController {
  constructor(private readonly taskService: TaskService) {}

  @Get('all')
  findAll() {
    return this.taskService.findAll()
  }

  @Get(':id')
  findById(@Param('id') id:string) {
    return this.taskService.findById(+id)
  }

  @Post()
  create(@Body() body: newClassDto){
    return this.taskService.create(body)
  }

  @Put(':id')
  update(@Param('id') id:string, @Body() dto: UpdateTaskDto) {
    return this.taskService.update(+id, dto)
  }
}
