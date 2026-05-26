import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule, } from '@angular/router';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-signin',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterModule,],
  templateUrl: './signin.html',
  styleUrls: ['./signin.css']
})
export class Signin {

  username: string = '';
  password: string = '';
  constructor(private router: Router,
    private http: HttpClient
  ) {}

  login() {
    const data = { username: this.username, 
      password: this.password };
      this.http.post('http://localhost:8080/account/login',data,{responseType: 'text'})
      .subscribe({
        next: (res) => {
          alert('Login Successful');
          console.log(res);
          this.router.navigate(['/dashboard']);
        },
        error:(err) => {
          alert('login failed');
          console.log(err);
        }
      });
    
  


    //if (this.username === 'admin' && this.password === '1234') {
      //alert('Login Successful');
      //this.router.navigate(['/signup']);
    //} else {
     // alert('Invalid Username or Password');
    //}

  }

}