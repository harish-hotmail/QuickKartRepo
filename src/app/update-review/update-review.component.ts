import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RatingService } from '../quickKart-services/rating-service/rating.service';

@Component({
  selector: 'app-update-review',
  templateUrl: './update-review.component.html',
  styleUrls: ['./update-review.component.css']
})
export class UpdateReviewComponent implements OnInit {

  productId: string;
  productName: string;
  rating: number;
  comments: string;
  emailId: string;

  status: boolean;
  errorMsg: string;

  constructor(private route: ActivatedRoute, private _ratingService: RatingService, private router: Router) { }

  ngOnInit(): void {
    this.emailId = sessionStorage.getItem("userEmail");
    this.productId = this.route.snapshot.params['productId'];
    this.productName = this.route.snapshot.params['productName'];
    this.rating = parseInt(this.route.snapshot.params['rating']);
    this.comments = this.route.snapshot.params['comments'];
  }

  updateReview(comments: string) {
    this._ratingService.updateReview(this.productId, this.productName, this.rating, comments, this.emailId).subscribe(
      responseUpdateReviewStatus => {
        this.status=responseUpdateReviewStatus;
        if (this.status) {
          alert("Product rating updated successfully.");
        }
        else {
          alert("Some error occured, please try after some time.");
        }
        this.router.navigate(['/viewRatings']);
      },
      responseUpdateRatingError => {
        this.errorMsg = responseUpdateRatingError;
        console.log(this.errorMsg);
        alert("Some error occured, please try after some time.");
      },
      () => console.log("UpdateReview method executed successfully.")
    );
  }


}
