import { Component, OnInit } from '@angular/core';
import { UserService } from '../quickKart-services/user-service/user.service';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  status: string;
  msg: string;
  errorMsg: string;

  constructor(private _userService: UserService, private router: Router) { }

  ngOnInit(): void {
  }

  submitLoginForm(form: NgForm) {
    this._userService.validateCredentials(form.value.email, form.value.password)
    .subscribe(
      responseLoginStatus => {
        this.status = responseLoginStatus;

        if (this.status.toLowerCase() != "invalid credentials") {
          sessionStorage.setItem('userEmail', form.value.email);
          sessionStorage.setItem('userRole', this.status);
          this.router.navigate(['/home']);
        }
        else {
          this.msg = this.status + ". Try again with valid credentials.";
        }

      },
      responseLoginError => {
        this.errorMsg = responseLoginError;
      },
      () => console.log("SubmitLoginForm method executed successfully")
    );
  }

}
