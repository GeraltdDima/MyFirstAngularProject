import { Component } from '@angular/core';
import { AboutButtonComponent } from '@shared/about-button/about-button.component';
import { GithubButtonComponent } from '@shared/github-button/github-button.component';
import { HomeButtonComponent } from '@shared/home-button/home-button.component';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
  imports: [
    AboutButtonComponent,
    HomeButtonComponent,
    GithubButtonComponent
  ]
})
export class HeaderComponent {}
