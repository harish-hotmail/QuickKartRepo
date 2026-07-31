import { Component, OnInit } from '@angular/core';
import { ICartProduct } from '../quickKart-interfaces/cartProducts';
import { UserService } from '../quickKart-services/user-service/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-cart',
  templateUrl: './view-cart.component.html',
  styleUrls: ['./view-cart.component.css']
})
export class ViewCartComponent {
  errorMsg: string;
  emailId: string;
  Products: ICartProduct[];
  showError: boolean = false;
  status: boolean;
  imageSrc: string;

  constructor(private _userService: UserService, private router: Router) { }

  ngOnInit() {
    this.emailId = sessionStorage.getItem('userEmail');

    this._userService.getCartProducts(this.emailId)
      .subscribe(
        responseCartProductData => {
          this.Products = responseCartProductData;
          if (this.Products.length == 0) {
            this.showError = true;
            this.errorMsg = "Your cart is empty.";
          }
        },
        responseCartProductError => {
          this.Products = null;
          this.errorMsg = responseCartProductError;
          console.log(this.errorMsg);
          if (this.Products.length == 0) {
            this.showError = true;
            this.errorMsg = "No records found.";
          }
        },
        () => console.log("GetCartProducts() method executed successfully")
    );
    this.imageSrc = "../../assets/quickKart-images/delete-item.jpg";
  }

  updateCart(pId: string, pName: string, qty: number, qtyAvailable: number) {
    this.router.navigate(['/updateCart', pId, pName, qty, qtyAvailable]);
  }

  removeProductFromCart(prod: ICartProduct) {
    this._userService.deleteCartProduct(prod.productId, this.emailId).subscribe(
      responseRemoveCartProductStatus => {
        this.status = responseRemoveCartProductStatus;
        if (this.status) {
          alert("Product deleted successfully.");
          this.ngOnInit();
        }
        else {
          alert("Product could not be deleted. Please try after sometime.");
        }
      },
      responseRemoveCartProductError => {
        this.errorMsg = responseRemoveCartProductError;
        alert("Something went wrong. Please try after sometime.");
      },
      () => console.log("RemoveProductFromCart method executed successfully")
    );
  }

  purchaseProduct(productId: string) {

    this._userService.purchaseProduct(this.emailId, productId).subscribe(
      responsePurchaseData => {
          alert('Purchase successful with purchase id : ' + responsePurchaseData);
      },
      responsePurchaseError => {
        this.errorMsg = responsePurchaseError;
        alert('Something went wrong');
      },
      () => { console.log('Purchase Product executed successfully'); }
    )
  }

}
