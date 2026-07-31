import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'home',
    templateUrl: './home.component.html'
})

export class HomeComponent implements OnInit {

  imgSrc: string = '../../assets/quickKart-images/quickKart.png';
  customerLayout: boolean = false;
  commonLayout: boolean = false;
  userRole: string;

  ngOnInit()
  {
  }

  constructor() {
    this.userRole = sessionStorage.getItem('userRole');
    if (this.userRole == "Customer") {
      this.customerLayout = true;
    }
    else {
      this.commonLayout = true;
    }
  }

}
