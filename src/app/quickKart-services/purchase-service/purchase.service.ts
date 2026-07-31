import { Injectable } from '@angular/core';
import { IPurchase } from 'src/app/quickKart-interfaces/purchase';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class PurchaseService {

  constructor(private http: HttpClient) { }

  GetPurchaseDetailsByEmailId(emailId: string): Observable<IPurchase[]> {
    let tempVar = this.http.get<IPurchase[]>('https://quickkartonlineservice.azurewebsites.net/api/Purchase/GetPurchaseDetailsByEmailId?emailId=' + emailId)
    .pipe(catchError(this.errorHandler));
    return tempVar;
  }

  errorHandler(error: HttpErrorResponse) {
    console.error(error);
    return throwError(error.message);
  }
}
