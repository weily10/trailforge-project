import { Component, inject, OnInit } from '@angular/core';
import { PrimeNGConfig } from 'primeng/api';
import { AuthService } from './core/services/auth.service';
import { UserService } from './core/services/user.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'TrailForge-project';
  sidebarOpen = true; // default: open

  constructor(
    private primengConfig: PrimeNGConfig,
    private userService: UserService,
  ) {}

  ngOnInit(): void {
    this.primengConfig.ripple = true;
    console.log('app');

    this.userService.loadCurrentUser().subscribe({
      error: (err) => console.error('load user failed', err),
    });
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
