import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class Loginguards implements CanActivate {
  constructor(private router: Router) {}

  canActivate(): boolean {
    const user = localStorage.getItem('currentUser');

    if (user) {
      // ถ้าเข้าสู่ระบบแล้ว ให้ไป /type
      this.router.navigate(['/type'], { replaceUrl: true });
      return false;
    } else {
      // ยังไม่ได้ล็อกอิน ให้เข้าหน้า /
      return true;
    }
  }
}
