import { Component } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faUser, faCloud, faCamera, IconDefinition } from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-footer',
  imports: [FontAwesomeModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss'
})
export class FooterComponent {
  public faUser: IconDefinition = faUser;
  public faCloud: IconDefinition = faCloud;
  public faCamera: IconDefinition = faCamera;
}
