import { Component } from '@angular/core';


interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  showMenu?: boolean;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})

export class AppComponent {
  title = 'homeUI';

  todos: Todo[] = [];
  showModal = false;

  newTodo: Partial<Todo> = {};

  // this func call when click for add TODO
  openModal() {
    // console.log("check model")
    this.showModal = true;
  }

  // this func call when click for close Add Todo model
  closeModal() {
    this.showModal = false;
    this.newTodo = {};
  }

  //save todo
  saveTodo() {
    this.todos.push({
      id: Date.now(),
      title: this.newTodo.title!,
      description: this.newTodo.description!,
      completed: false,
    });
    this.closeModal();
  }

  //toggle menu
  toggleMenu(todo: Todo) {
  this.todos.forEach(t => {
    if (t !== todo) t.showMenu = false;
  });
  todo.showMenu = !todo.showMenu;
}

// this func call when click om markdone menu 
  markDone(todo: Todo) {
    todo.completed = true;
    todo.showMenu = false;
  }

  // this func call when click on delete menu
  deleteTodo(id: number) {
    this.todos = this.todos.filter(todo => todo.id !== id);
  }
}

