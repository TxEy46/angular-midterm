import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Header } from '../header/header';
import { MatIconModule } from '@angular/material/icon';

interface Coffee {
  ProductNo: number;
  ProductName: string;
  TypeProduct: { TypeNo: number; TypeName: string; Image: string };
  Description: string;
  Image: string;
}

@Component({
  selector: 'app-list',
  standalone: true,
  imports: [CommonModule, HttpClientModule, Header, MatIconModule],
  templateUrl: './list.html',
  styleUrls: ['./list.scss']
})
export class List implements OnInit {
  coffees: Coffee[] = [];
  type: string = '';

  constructor(private http: HttpClient, private route: ActivatedRoute, private router: Router) { }

  ngOnInit(): void {
    this.type = this.route.snapshot.paramMap.get('type') || '';
    this.http.get<{ Coffee: Coffee[] }>('assets/data.json').subscribe({
      next: (data) => {
        this.coffees = data.Coffee.filter(c => {
          if (this.type === 'hot') return c.TypeProduct.TypeName === 'ร้อน';
          if (this.type === 'cool') return c.TypeProduct.TypeName === 'เย็น';
          if (this.type === 'smooty') return c.TypeProduct.TypeName === 'ปั่น';
          return true;
        });
      },
      error: (err) => console.error(err)
    });
  }

  getTypeName(): string {
    if (this.type === 'hot') return 'ร้อน';
    if (this.type === 'cool') return 'เย็น';
    if (this.type === 'smooty') return 'ปั่น';
    return '';
  }

  Back() {
    this.router.navigate(['/type']);  // ใช้งาน Router ได้แล้ว
  }

  AddToCart(coffee: Coffee) {
    alert(`เพิ่ม ${coffee.ProductName} ลงตะกร้าแล้ว! 🛒`);
  }
}
