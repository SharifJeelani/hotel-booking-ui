import { Injectable } from '@angular/core';
import { AuthService } from './auth.service';
import { ActivatedRouteSnapshot, Router } from '@angular/router';
import { jwtDecode as jwt_decode } from 'jwt-decode';

@Injectable({
  providedIn: 'root'
})
export class RouteGuardService {

  constructor(
    public auth: AuthService,
    public router : Router,
    ) { }

    canActivate(route:ActivatedRouteSnapshot): boolean{

      const token: string | null = localStorage.getItem('token');
   
      if (!token) {
        this.router.navigate(['/auth/login']);
        return false;
      }

      let tokenPayload:any;

      try {
        tokenPayload = jwt_decode(token);
      } catch (err) {
        localStorage.clear();
        this.router.navigate(['/auth/login']);
        return false;
      }


      const expectedRoleArray = route.data['expectedRole'];
      let checkRole = false;

      if (Array.isArray(expectedRoleArray)) {
        checkRole = expectedRoleArray.includes(tokenPayload.role);
      }
      if (!checkRole) {
        this.router.navigate(['/auth/login']); 
        return false;
      }
  
      return true; 
    }
}
