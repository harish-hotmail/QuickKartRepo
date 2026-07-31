import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators, FormControl } from '@angular/forms';
import { IUser } from '../quickKart-interfaces/user';
import { UserService } from '../quickKart-services/user-service/user.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  msg: string = "";
  registerForm: FormGroup;
  user: IUser;
  status: boolean;

  constructor(private formBuilder: FormBuilder, private _userService: UserService, private router: Router) { }

  ngOnInit(): void {
    this.registerForm = this.formBuilder.group({
      emailId: ['', [Validators.required, Validators.minLength(12), Validators.email]],
      gender: ['', Validators.required],
      password: ['', Validators.required],
      dateOfbirth: ['', [Validators.required, checkDate]],
      address: ['', Validators.required]
    });
  }

  registerUser(form: FormGroup) {
    if (this.registerForm.valid) {
      this.user = { emailId: form.value.emailId, userPassword: form.value.password, roleId: 2, gender: form.value.gender, dateOfBirth: form.value.dateOfbirth, address: form.value.address };
      this._userService.registerUser(this.user).subscribe(
        responseStatus => {
          this.status = responseStatus;
          alert('User registered successfully');
          this.router.navigate(['/login']);
        },
        responseError => {
          console.log(responseError);
          alert('Something went wrong');
        },
        () => console.log("completed")
      );
    }
    else {
      this.msg = "There are few validation errors in the form. Please check...";
    }
  }
}


function checkDate(control: FormControl) {
  var currentDate = new Date();
  var givenDate = new Date(control.value)

  if (givenDate <= currentDate || givenDate == null) {
    return null;
  }
  else {
    return {
      dateError: {
        message: "Enter a date less than today's date"
      }
    };
  }
}

