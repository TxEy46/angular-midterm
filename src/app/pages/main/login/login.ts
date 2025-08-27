import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';

interface User {
  email: string;
  password: string;
  fullname: string;
  role: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    FormsModule,
    MatIconModule
  ],
  templateUrl: './login.html',
  styleUrls: ['./login.scss']
})
export class Login implements OnInit {
  email: string = '';
  password: string = '';
  users: User[] = [];

  constructor(private router: Router, private http: HttpClient) {}

  ngOnInit(): void {
    // โหลดข้อมูลผู้ใช้ทั้งหมด
    this.http.get<{ users: User[] }>('assets/user.json').subscribe({
      next: data => this.users = data.users,
      error: err => console.error(err)
    });
  }

  login() {
    // ตรวจสอบ email และ password
    const user = this.users.find(u => u.email === this.email && u.password === this.password);
    
    if (user) {
      // บันทึกผู้ใช้ปัจจุบัน
      localStorage.setItem('currentUser', JSON.stringify(user));
      
      // ไปหน้า /type หรือหน้าที่กำหนด
      this.router.navigate(['/type'], { replaceUrl: true });
    } else {
      alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง ❌');
    }
  }
}
