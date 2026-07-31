import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RatingService } from '../quickKart-services/rating-service/rating.service';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-rate-product',
  templateUrl: './rate-product.component.html',
  styleUrls: ['./rate-product.component.css']
})
export class RateProductComponent implements OnInit {
  productId: string;
  productName: string;
  reviewRating: number;
  reviewComments: string;
  emailId: string;
  errMsg: string;

  constructor(private route: ActivatedRoute, private router: Router, private _ratingService: RatingService) { }

  ngOnInit(): void {
    this.productId = this.route.snapshot.params['productId'];
    this.productName = this.route.snapshot.params['productName'];
    this.emailId = sessionStorage.getItem("userEmail");
    this.reviewComments = '';
  }

  rateProduct(productId: string, productName: string, reviewRating: number, reviewComments: string) {
    //rateProduct(rateForm: NgForm) {
    this._ratingService.rateProduct(productId, productName, reviewRating, reviewComments, this.emailId)
      .subscribe(
      rateProdRes => {
        if (rateProdRes) {
          alert("Product rating added sucessfully.");
          this.router.navigate(['/viewRatings']);
        }
        console.log(rateProdRes);
      },
      rateProdError => {
        this.errMsg = rateProdError;
        console.log(this.errMsg);
        alert("Sorry, something went wrong. Please try again after sometime.");
      },
      () => console.log("We did it!")
    );

  }

}
