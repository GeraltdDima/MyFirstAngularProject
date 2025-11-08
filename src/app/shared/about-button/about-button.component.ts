import { Component} from '@angular/core';
import { Router } from '@angular/router';
import {ButtonComponent} from '@shared/button/button.component';
import {PagesConfig} from '@config/pages.config';

@Component({
  selector: 'app-about-button',
  standalone: true,
  templateUrl: './about-button.component.html',
  imports: [ButtonComponent]
})
export class AboutButtonComponent {
  constructor(private router: Router) {
    this.router = router;
  }

  goToAbout() {
    this.router.navigate([PagesConfig.About]);
  }
}
