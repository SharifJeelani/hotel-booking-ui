import { inject } from '@angular/core';
import { HttpInterceptorFn, HttpRequest, HttpHandlerFn } from '@angular/common/http';
import { Router } from '@angular/router';
import { NgxUiLoaderService } from 'ngx-ui-loader';
import { Observable, throwError } from 'rxjs';
import { catchError, finalize } from 'rxjs/operators';
import { environment } from '../../environments/environment';

export const tokenInterceptor: HttpInterceptorFn = (request: HttpRequest<unknown>, next: HttpHandlerFn): Observable<any> => {
  const router = inject(Router);
  const ngxLoader = inject(NgxUiLoaderService);

  const token = localStorage.getItem('token');
  
  let modifiedRequest = request.clone({
    setHeaders: {
      'x-api-key': environment.API_KEY
    }
  });

  if (token) {
    modifiedRequest = modifiedRequest.clone({
      setHeaders: { Authorization: `Bearer ${token}` }
    });
  }

  ngxLoader.start();

  return next(modifiedRequest).pipe(
    finalize(() => ngxLoader.stop()),
    catchError((err) => {
      if (err.status === 401 || err.status === 403) {
        console.error('Unauthorized request:', err.url);
        
        if (router.url !== '/') {
          localStorage.clear();
          router.navigate(['/auth/login']);
        }
      }
      
      return throwError(() => err);
    })
  );
};
