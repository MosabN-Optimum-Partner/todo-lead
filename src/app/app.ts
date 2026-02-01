import { Component, signal } from '@angular/core';
import { Wrapper } from "./wrapper/wrapper";

// import { InputArea } from './input-area/input-area';
// import { TodosList } from './todos-list/todos-list';

@Component({
  selector: 'app-root',
  // imports: [InputArea, TodosList],
  imports: [Wrapper],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('todo-lead');
}
