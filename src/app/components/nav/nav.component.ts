import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faBars, IconDefinition, faUser, faCloud, faCamera } from '@fortawesome/free-solid-svg-icons';

@Component({
  selector: 'app-nav',
  imports: [RouterModule, FontAwesomeModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss'
})
export class NavComponent {
  public faBars: IconDefinition = faBars;
  public faUser: IconDefinition = faUser;
  public faCloud: IconDefinition = faCloud;
  public faCamera: IconDefinition = faCamera;
  public menuAbierto: boolean = false;

  toggleMenu(){
    this.menuAbierto = !this.menuAbierto;
  }

  cerrarMenu(id: string){
    this.menuAbierto = false;
    const el = document.getElementById(id);
    console.log(id, el)
    el?.scrollIntoView({ behavior: 'smooth' });
  }
}
