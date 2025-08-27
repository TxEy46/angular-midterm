import { Component } from '@angular/core';
import { Header } from '../header/header';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-type',
  imports: [Header, RouterModule],
  templateUrl: './type.html',
  styleUrl: './type.scss'
})

export class Type {
}
