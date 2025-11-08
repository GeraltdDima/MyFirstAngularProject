import { Component} from '@angular/core';
import {HeaderComponent} from '@screens/header/header.component';
import {FooterComponent} from '@screens/footer/footer.component';

@Component({
  selector: 'app-page-layout',
  standalone: true,
  templateUrl: './page-layout.component.html',
  styleUrls: ['./page-layout.component.css'],
  imports: [
    HeaderComponent,
    FooterComponent
  ]
})
export class PageLayoutComponent {}
