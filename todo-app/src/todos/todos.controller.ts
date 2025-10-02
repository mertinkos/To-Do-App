import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { TodosService } from './todos.service';
import { Todo } from './todo.model';

@Controller('todos')
export class TodosController {
  constructor(private readonly todosService: TodosService) {}

  @Get()
  findAll(): Todo[] {
    return this.todosService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Todo | undefined {
    return this.todosService.findOne(Number(id));
  }

  @Post()
  create(@Body('title') title: string): Todo {
    return this.todosService.create(title);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body('title') title?: string, @Body('isDone') isDone?: boolean,
  ): Todo | undefined {
    return this.todosService.update(Number(id), title, isDone);
  }

  @Delete(':id')
  remove(@Param('id') id: string): boolean {
    return this.todosService.remove(Number(id));
  }
}
