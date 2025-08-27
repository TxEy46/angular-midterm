import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class Guards implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const user = localStorage.getItem('currentUser');

    if (!user) {
      // ยังไม่ได้ล็อกอิน → กลับไปหน้า login
      this.router.navigate(['/'], { replaceUrl: true });
      return false;
    }

    // ถ้าเป็นหน้า list/:type → ตรวจสอบค่าของ type
    const allowedTypes = ['hot', 'cool', 'smooty'];
    const type = route.params['type'];
    if (type && !allowedTypes.includes(type)) {
      // ถ้า type ไม่ตรง → ไปหน้า Pagenotfound
      this.router.navigate(['/pagenotfound'], { replaceUrl: true });
      return false;
    }

    return true;
  }
}
