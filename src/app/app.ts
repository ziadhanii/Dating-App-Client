import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterOutlet } from "@angular/router";
import { lastValueFrom } from 'rxjs';
import { AccountService } from '../core/services/account.service';
import { Nav } from "../layouts/nav/nav";
import { User } from '../types/user';

@Component({
  selector: 'app-root',
  imports: [Nav, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  protected members = signal<User[]>([]);

  private accountService = inject(AccountService);
  protected router = inject(Router);
  private http = inject(HttpClient);
  protected title = 'Dating App';


  async ngOnInit() {
    this.members.set(await this.getMembers());
    this.setCurrentUser();
  }

  setCurrentUser() {
    const userString = localStorage.getItem('user');
    if (!userString)
      return;

    const user = JSON.parse(userString);
    this.accountService.currentUser.set(user);
  }



  async getMembers() {
    try {
      return lastValueFrom(this.http.get<User[]>('https://localhost:5001/api/members'));
    } catch (error) {
      console.error('Error fetching members:', error);
      throw error;
    }

  }
}
