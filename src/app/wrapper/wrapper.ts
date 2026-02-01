import { Component } from '@angular/core';
import { InputArea } from '../input-area/input-area';
import { TodosList } from '../todos-list/todos-list';

@Component({
  selector: 'app-wrapper',
  imports: [InputArea, TodosList],
  templateUrl: './wrapper.html',
  styleUrl: './wrapper.scss',
})
export class Wrapper {}
