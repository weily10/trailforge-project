import { Component, inject, OnInit } from '@angular/core';
import { PrimeNGConfig } from 'primeng/api';
import { AuthService } from './core/services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit {
  title = 'TrailForge-project';
  sidebarOpen = true; // default: open
  private auth = inject(AuthService);

  constructor(private primengConfig: PrimeNGConfig) {}

  ngOnInit(): void {
    if (this.auth.getToken()) {
      this.auth.loadUser().subscribe();
    }
    this.primengConfig.ripple = true;
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
