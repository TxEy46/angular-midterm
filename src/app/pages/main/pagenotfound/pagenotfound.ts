import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pagenotfound',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './pagenotfound.html',
  styleUrl: './pagenotfound.scss'
})
export class Pagenotfound {
  constructor(private router: Router) {}

  back() {
    this.router.navigate(['/']);
  }
}
