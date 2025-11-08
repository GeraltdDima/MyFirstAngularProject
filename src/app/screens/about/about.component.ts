import { Component} from '@angular/core';
import {PageLayoutComponent} from '@screens/layouts/page-layout/page-layout.component';

@Component({
  selector: 'app-about-page',
  standalone: true,
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  imports: [
    PageLayoutComponent
  ]
})
export class AboutPageComponent {}
