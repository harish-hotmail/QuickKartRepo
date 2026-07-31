import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { ICartProduct } from 'src/app/quickKart-interfaces/cartProducts';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { IUser } from '../../quickKart-interfaces/user';
import { ICart } from 'src/app/quickKart-interfaces/cart';
import { IPurchase } from 'src/app/quickKart-interfaces/purchase';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http: HttpClient) { }

  getCartProducts(emailId: string): Observable<ICartProduct[]> {
    return this.http.get<ICartProduct[]>('https://quickkartonlineservice.azurewebsites.net/api/user/GetCartProducts?emailId=' + emailId)
      .pipe(catchError(this.errorHandler));
  }

  validateCredentials(id: string, password: string): Observable<string> {
    var userObj: IUser;
    userObj = { emailId: id, userPassword: password, gender: null, roleId: null, dateOfBirth: null, address: null };
    return this.http.post<string>('https://quickkartonlineservice.azurewebsites.net/api/user/ValidateUserCredentials', userObj).pipe(catchError(this.errorHandler));
  }

  addProductToCart(productId: string, emailId: string): Observable<boolean> {
    var cartObj: ICart;
    cartObj = { productId: productId, emailId: emailId, quantity: 1 };
    return this.http.post<boolean>('https://quickkartonlineservice.azurewebsites.net/api/user/AddProductToCart', cartObj).pipe(catchError(this.errorHandler));
  }

  purchaseProduct(emailId: string, productId: string): Observable<number> {
    //var purchaseObj: IPurchase = { productId: productId, productName: null, purchaseId: null, emailId: emailId, quantityPurchased: 1, dateOfPurchase: dateOfPurchase };
    //return this.http.post<boolean>('https://quickkartonlineservice.azurewebsites.net/api/user/InsertPurchaseDetails?productId="'+productId+'"&emailId="'+emailId+'"&qty='+qty).pipe(catchError(this.errorHandler));
    return this.http.post<number>('https://quickkartonlineservice.azurewebsites.net/api/user/InsertPurchaseDetails?emailId='+emailId+'&productId='+productId+'&qty=1', null).pipe(catchError(this.errorHandler));

  }

  updateCartProduct(emailId: string, productId: string, qty: number): Observable<boolean> {
    var cartObj: ICart;
    cartObj = { productId: productId, emailId: emailId, quantity: qty };
    return this.http.put<boolean>('https://quickkartonlineservice.azurewebsites.net/api/user/UpdateCartProducts', cartObj).pipe(catchError(this.errorHandler));
  }

  deleteCartProduct(prodId: string, emailId: string): Observable<boolean> {
    var cartObj: ICart;
    cartObj = { productId: prodId, emailId: emailId, quantity: 0 };
    let httpOptions = { headers: new HttpHeaders({ 'Content-Type': 'application/json' }), body: cartObj };
    return this.http.delete<boolean>('https://quickkartonlineservice.azurewebsites.net/api/user/DeleteCartProduct', httpOptions).pipe(catchError(this.errorHandler));
  }

  registerUser(userObj: IUser): Observable<boolean> {
    return this.http.post<boolean>('https://quickkartonlineservice.azurewebsites.net/api/user/InsertUserDetails', userObj).pipe(catchError(this.errorHandler));
  }

  errorHandler(error: HttpErrorResponse) {
    console.error(error);
    return throwError(error.message);
  }
}
