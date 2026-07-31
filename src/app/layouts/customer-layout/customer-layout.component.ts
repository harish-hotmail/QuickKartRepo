import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-layout',
  templateUrl: './customer-layout.component.html',
  styleUrls: ['./customer-layout.component.css']
})
export class CustomerLayoutComponent implements OnInit {
  userRole: string;
  emailId: string;

  constructor(private router: Router) {
    this.userRole = sessionStorage.getItem('userRole');
    this.emailId = sessionStorage.getItem('userEmail');
  }

  ngOnInit() {
  }

  logout() {
    sessionStorage.removeItem('userEmail');
    sessionStorage.removeItem('userRole');
    this.router.navigate(['login']);
  }
}
