import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Account {
  private baseUrl = 'http://localhost:8080/account';

  constructor(private http: HttpClient) {}
  getAllAccounts(): Observable<any> {
    return this.http.get(this.baseUrl);

  }
  createAccount(accountData:any){
    return this.http.post(`${this.baseUrl}/create`, accountData);
  }
  deposit(Id: number, amount: number){
    return this.http.post(`${this.baseUrl}/deposit/${Id}`, { amount : amount}

    );
  }
  withdraw(Id: number, amount: number){
    return this.http.post(`${this.baseUrl}/withdraw/${Id}`, { amount : amount}
    );
  }
  transfer(fromId: number, toId: number, amount: number){
    return this.http.post(`${this.baseUrl}/transfer`, { fromAccount:fromId, toAccount:toId, amount: amount }
    );
  }

}
