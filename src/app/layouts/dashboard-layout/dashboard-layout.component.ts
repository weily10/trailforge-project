import { Component, DestroyRef, inject } from '@angular/core';
import { PrimeNGConfig } from 'primeng/api';
import { Router } from '@angular/router';
import { UserService } from 'src/app/core/services/user.service';
import { UserData } from 'src/app/core/models/user.model';
@Component({
  selector: 'app-dashboard-layout',
  templateUrl: './dashboard-layout.component.html',
  styleUrls: ['./dashboard-layout.component.css'],
})
export class DashboardLayoutComponent {
  sidebarOpen = false;
  userData: UserData | null = null;

  constructor(
    private primengConfig: PrimeNGConfig,
    private router: Router,
    private userService: UserService,
  ) {
    const mq = window.matchMedia('(max-width: 767px)');
    const handler = (e: MediaQueryList | MediaQueryListEvent) => {
      if (e.matches) this.sidebarOpen = false;
    };

    handler(mq); // run once on load
    mq.addEventListener('change', handler);

    inject(DestroyRef).onDestroy(() =>
      mq.removeEventListener('change', handler),
    );
  }

  loadUser() {
    this.userService.getCurrentUser().subscribe({
      next: (data) => {
        console.log('userService', data);

        this.userData = data;
      },
      error: (err) => {
        console.error('error', err);
      },
    });
  }

  ngOnInit(): void {
    this.primengConfig.ripple = true;
    this.loadUser();
  }

  toggleSidebar(): void {
    this.sidebarOpen = !this.sidebarOpen;
  }

  logout(): void {
    sessionStorage.clear();
    this.router.navigate(['/login']);
    console.log('User logged out');
  }
}
