import { Injectable } from '@nestjs/common';
import { Todo } from './todo.model';

@Injectable()
export class TodosService {
  private todos: Todo[] = [];
  private nextId = 1;

  findAll(): Todo[] {
    return this.todos;
  }

  findOne(id: number): Todo | undefined {
    return this.todos.find(todo => todo.id === id);
  }

  create(title: string): Todo {
    const newTodo: Todo = { id: this.nextId++, title, isDone: false };
    this.todos.push(newTodo);
    return newTodo;
  }

  update(id: number, title?: string, isDone?: boolean): Todo | undefined {
    const todo = this.findOne(id);
    if (todo) {
      if (title !== undefined) todo.title = title;
      if (isDone !== undefined) todo.isDone = isDone;
    }
    return todo;
  }

  remove(id: number): boolean {
    const index = this.todos.findIndex(todo => todo.id === id);
    if (index === -1) return false;
    this.todos.splice(index, 1);
    return true;
  }
}
