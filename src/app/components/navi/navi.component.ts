import { Component, Signal } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { CartSummaryComponent } from '../cart-summary/cart-summary.component';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-navi',
    imports: [CartSummaryComponent, RouterLink, RouterLinkActive],
    templateUrl: './navi.component.html',
    styleUrl: './navi.component.css'
})
export class NaviComponent {
  readonly isAuthenticated: Signal<boolean>;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.isAuthenticated = this.authService.isAuthenticated;
  }

  logout(): void {
    this.authService.logout();
    void this.router.navigateByUrl('/');
  }
}
