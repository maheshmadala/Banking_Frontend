import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Account } from '../../services/account';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './signup.html',
  styleUrls: ['./signup.css']
})
export class Signup {

  fullname: string = '';
  email: string = '';
  password: string = '';
  confirmpassword: string = '';
  phone: string = '';
  city: string = '';
  accountType: string = 'savings';
  constructor(private router: Router,
    private accountService: Account
  ) {}

  signup() {

    if (this.password === this.confirmpassword) {
      const data = { accountHolderName: this.fullname,
        accountNumber:'123456',
         email: this.email, 
         password: this.password
         , phone: this.phone,
          city: this.city, 
         accountType: this.accountType };
      this.accountService.createAccount(data)
      .subscribe(
        (response) => {
          alert('Signup Successful');
          this.router.navigate(['/dashboard']);
        },
        (error) => {
          alert('Error occurred during signup');
        }
      );
    } else {
      alert('Passwords do not match');
    }

  }

}