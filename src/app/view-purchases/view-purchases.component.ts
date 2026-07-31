import { Component, OnInit } from '@angular/core';
import { IPurchase } from '../quickKart-interfaces/purchase';
import { PurchaseService } from '../quickKart-services/purchase-service/purchase.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-view-purchases',
  templateUrl: './view-purchases.component.html',
  styleUrls: ['./view-purchases.component.css']
})
export class ViewPurchasesComponent implements OnInit {

  purchases: IPurchase[];
  filteredPurchases: IPurchase[];
  showMsgDiv: boolean = false;
  errorMsg: string;
  emailId: string;

  constructor(private _purchaseService: PurchaseService, private router: Router) {
    this.emailId = sessionStorage.getItem('userEmail');
  }

  ngOnInit(): void {

    this.getPurchases();
  }

  getPurchases() {
    this._purchaseService.GetPurchaseDetailsByEmailId(this.emailId).subscribe(
      responsePurchaseData => {
        this.purchases = responsePurchaseData;
        this.showMsgDiv = false;
      },
      responseProductError => {
        this.purchases = null;
        this.errorMsg = responseProductError;
        console.log(this.errorMsg);
      },
      () => { console.log("getPurchases() method executed successfully"); }
    );
  }

  rateProduct(productId: string, productName: string) {
    this.router.navigate(['/rateProduct',  productId, productName]);
  }

}
