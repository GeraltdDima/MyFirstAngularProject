import { Component } from "@angular/core";
import {ButtonComponent} from '@shared/button/button.component';

@Component({
  selector: "app-github-button",
  standalone: true,
  templateUrl: "./github-button.component.html",
  imports: [ButtonComponent]
})
export class GithubButtonComponent {
  githubUrl: string = "https://github.com/GeraltdDima";

  openGithub() {
    window.open(this.githubUrl, "_blank");
  }
}
