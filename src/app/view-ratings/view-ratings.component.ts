import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { IRating } from '../quickKart-interfaces/rating';
import { RatingService } from '../quickKart-services/rating-service/rating.service';

@Component({
  selector: 'app-view-ratings',
  templateUrl: './view-ratings.component.html',
  styleUrls: ['./view-ratings.component.css']
})
export class ViewRatingsComponent implements OnInit {

  ratings: IRating[] = [];
  stars: number[];
  showMsgDiv: boolean = false;
  errorMsg: string;
  emailId: string;

  status: boolean;

  constructor(private _ratingService: RatingService, private router: Router) {

  }

  ngOnInit() {
    this.emailId = sessionStorage.getItem('userEmail');
    this.getRatings();
  }

  getRatings() {
    this._ratingService.getRatings(this.emailId).subscribe(
      responseRatingData => {
        for (let i = 0; i < responseRatingData.length; i++) {
          this.ratings[i] = responseRatingData[i];
        }
        this.showMsgDiv = false;
      },
      responseRatingError => {
        this.ratings = null;
        this.showMsgDiv = true;
        this.errorMsg = responseRatingError;
        console.log(this.errorMsg);
      },
      () => { console.log("getRatings() method executed successfully"); }
    );
  }

  updateReview(productId: string, productName: string, rating: number, comments: string) {
    this.router.navigate(['/updateReview', productId, productName, rating, comments]);
  }

  removeRating(rating: IRating) {
    this._ratingService.deleteRating(rating.productId, rating.productName, rating.reviewRating, rating.reviewComments,rating.emailId).subscribe(
      responseRemoveRatingStatus => {
        this.status = responseRemoveRatingStatus;
        if (this.status) {
          alert("Rating deleted successfully.");
          location.reload();
        }
        else {
          alert("Rating information could not be deleted. Please try after sometime.");
        }
      },
      responseRemoveRatingError => {
        this.errorMsg = responseRemoveRatingError;
        alert("Something went wrong. Please try after sometime.");
      },
      () => console.log("RemoveRating() method executed successfully")
    );
  }
}
