import { Component } from '@angular/core';
import { FormComponent } from '../../components/form/form.component';
import { CountDownComponent } from '../../components/count-down/count-down.component';
import { StepsComponent } from '../../components/steps/steps.component';
import { AwardsComponent } from '../../components/awards/awards.component';

@Component({
  selector: 'app-home',
  imports: [FormComponent, CountDownComponent, StepsComponent, AwardsComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

}
