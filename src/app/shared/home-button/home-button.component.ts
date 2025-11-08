import { Component} from '@angular/core';
import { Router } from '@angular/router';
import { ButtonComponent } from '@shared/button/button.component';
import {PagesConfig} from '@config/pages.config';

@Component({
  selector: 'app-home-button',
  standalone: true,
  templateUrl: './home-button.component.html',
  imports: [ButtonComponent]
})
export class HomeButtonComponent {
  constructor(private router: Router) {
    this.router = router;
  }

  goToHome() {
    this.router.navigate([PagesConfig.Home]);
  }
}
