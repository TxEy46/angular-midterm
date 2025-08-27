import { Component } from '@angular/core';
import { Login } from "./login/login";

@Component({
  selector: 'app-main',
  imports: [Login ],
  templateUrl: './main.html',
  styleUrl: './main.scss'
})
export class Main {

}
