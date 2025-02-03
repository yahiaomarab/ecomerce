import { Component } from '@angular/core';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  visiable:boolean=false;
  confirmVisible:boolean=false;
  kindIcon:string='fa-solid fa-eye-slash';
  usersSignUp: any[] = [];

  signUpObj: any = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  };
  onSignUp() {
    if ('signUpUsers' in localStorage) {
      this.usersSignUp = JSON.parse(localStorage.getItem('signUpUsers')!);
      let isDublicate = this.usersSignUp.find(
        (user) =>
        user.firstName == this.signUpObj.firstName ||
        user.lastName == this.signUpObj.lastName ||
        user.email == this.signUpObj.email
        );
        if (isDublicate) {
          alert('this user has already signed ');
        } else {
          this.usersSignUp.push(this.signUpObj);
        }
        localStorage.setItem('signUpUsers', JSON.stringify(this.usersSignUp));
      } else {
        this.usersSignUp.push(this.signUpObj);
        localStorage.setItem('signUpUsers', JSON.stringify(this.usersSignUp));
      }
    }
    changePasswordVisibility() {
      this.visiable = !this.visiable;
      if (this.visiable) {
        this.kindIcon = 'fa fa-eye';
      } else {
        this.kindIcon = 'fa-solid fa-eye-slash';
      }
    }
    changeConfirmPasswordVisibility() {
      this.confirmVisible = !this.confirmVisible;
      if (this.confirmVisible) {
        this.kindIcon = 'fa fa-eye';
      } else {
        this.kindIcon = 'fa-solid fa-eye-slash';
      }
    }
}
