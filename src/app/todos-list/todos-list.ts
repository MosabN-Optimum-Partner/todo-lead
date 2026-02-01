import { Component } from '@angular/core';
import { Todo } from "../todo/todo";

@Component({
  selector: 'app-todos-list',
  imports: [Todo],
  templateUrl: './todos-list.html',
  styleUrl: './todos-list.scss',
})
export class TodosList {

}
