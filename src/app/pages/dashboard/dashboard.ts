import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { Account } from '../../services/account';

@Component({
  selector: 'app-dashboard',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule
  ],

  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})

export class Dashboard implements OnInit {

  accounts: any[] = [];
  fullName: string = '';
  email: string = '';
  phone: string = '';
  city: string = '';
  accountType: string = '';
  balance: string = '';
  password: string = '';
 

  constructor(private accountService: Account) {}

  ngOnInit(): void {

    this.loadAccounts();

  }

  loadAccounts() {

    this.accountService.getAllAccounts().subscribe({

      next: (data: any) => {

        this.accounts = data.filter(
          (a:any) => a.accountHolderName != null
        );

        this.accounts.forEach((acc:any) => {

          acc.depositAmount = 0;
          acc.withdrawAmount = 0;
          acc.transferAmount = 0;
          acc.transferAccountId = 0;

        });
        

      },

      error: (err:any) => {

        console.error(err);

      }

    });

  }
  createAccount() {

    const accountData = {
      accountHolderName: this.fullName,
      email: this.email,
      phone: this.phone,
      city: this.city,
      accountType: this.accountType,
      balance: this.balance,
      password: this.password
    };

    this.accountService.createAccount(accountData).subscribe({

      next: (res:any) => {
        alert('Account Created Successfully');
        console.log(res);
        this.loadAccounts();
      },

      error: (err:any) => {

        console.log(err);

      }

    });

  }

  depositMoney(acc: any) {

    this.accountService
      .deposit(acc.accId, acc.depositAmount)
      .subscribe({

        next: () => {

          alert('Deposit Successful');
          this.loadAccounts();

        },

        error: (err:any) => {

          console.error(err);

        }

      });

  }

  withdrawMoney(acc: any) {

    this.accountService
      .withdraw(acc.accId, acc.withdrawAmount)
      .subscribe({

        next: () => {

          alert('Withdrawal Successful');
          this.loadAccounts();

        },

        error: (err:any) => {

          console.error(err);

        }

      });

  }

  transferMoney(acc: any) {

    this.accountService
      .transfer(
        acc.accId,
        acc.transferAccountId,
        acc.transferAmount
      )
      .subscribe({

        next: () => {

          alert('Transfer Successful');
          this.loadAccounts();

        },

        error: (err:any) => {

          console.error(err);

        }

      });

  }

}