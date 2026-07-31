import { Injectable } from '@angular/core';
import { HttpErrorResponse, HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { IRating } from 'src/app/quickKart-interfaces/rating';

@Injectable({
  providedIn: 'root'
})
export class RatingService {

  ratings: IRating[];
  constructor(private http: HttpClient) { }

  getRatings(emailId: string): Observable<IRating[]> {

    let tempVar = this.http.get<IRating[]>(
      'https://quickkartonlineservice.azurewebsites.net/api/Rating/DisplayAllReviewDetailsByEmailId?emailId=' + emailId)
      .pipe(catchError(this.errorHandler));
    return tempVar;
  }

  rateProduct(productId: string, productName: string, reviewRating: number, reviewComments: string, emailId: string): Observable<boolean> {
    var ratingObj: IRating;
    ratingObj = { productId: productId, productName: productName, reviewRating: reviewRating, reviewComments: reviewComments, emailId: emailId };
    let tempVar = this.http.post<boolean>('https://quickkartonlineservice.azurewebsites.net/api/Rating/InsertRating', ratingObj)
    .pipe(catchError(this.errorHandler));
    return tempVar;
  }

  updateReview(productId: string, productName: string, reviewRating: number, reviewComments: string, emailId: string): Observable<boolean> {
    var ratingObj: IRating;
    ratingObj = { productId: productId, productName: productName, reviewRating: reviewRating, reviewComments: reviewComments, emailId: emailId };
    let tempVar = this.http.put<boolean>('https://quickkartonlineservice.azurewebsites.net/api/Rating/UpdateReviewComments', ratingObj)
    .pipe(catchError(this.errorHandler));
    return tempVar;
  }

  deleteRating(productId: string, productName: string, reviewRating: number, reviewComments: string, emailId: string): Observable<boolean> {
    var ratingObj: IRating;
    ratingObj = { productId: productId, productName: productName, reviewRating: reviewRating, reviewComments: reviewComments, emailId: emailId };
    let httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }), body: ratingObj };
    let tempVar = this.http.delete<boolean>('https://quickkartonlineservice.azurewebsites.net/api/Rating/DeleteRating', httpOptions)
    .pipe(catchError(this.errorHandler));
    return tempVar;
  }

  errorHandler(error: HttpErrorResponse) {
    console.error(error);
    return throwError(error.message);
  }
}
