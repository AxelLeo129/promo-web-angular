import { Component, OnInit, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-steps',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './steps.component.html',
  styleUrls: ['./steps.component.scss']
})
export class StepsComponent implements OnInit {
  pasos = [
    {
      id: 1,
      numero: 'assets/img/icons/numbers/01.svg',
      icono: 'assets/img/icons/steps/Sacov.svg',
      texto: 'Compra <br> <strong>5 sacos</strong><br> Cemento GU',
      alt: 'Icono Compra'
    },
    {
      id: 2,
      numero: 'assets/img/icons/numbers/02.svg',
      icono: 'assets/img/icons/steps/Puerta.svg',
      texto: 'Recibe <br> tu sobre',
      alt: 'Icono Sobre'
    },
    {
      id: 3,
      numero: 'assets/img/icons/numbers/03.svg',
      icono: 'assets/img/icons/steps/Premio.svg',
      texto: 'Ábrelo y <br> descubre <br> tu premio',
      alt: 'Icono Premio'
    },
    {
      id: 4,
      numero: 'assets/img/icons/numbers/04.svg',
      icono: 'assets/img/icons/steps/Datos.svg',
      texto: 'Ingresa <br> tus datos en la <br> web o <br> deposita tu <br> sobre en el <br> buzón',
      alt: 'Icono Datos'
    }
  ];

  indiceActual = 0;
  esMovil = false;

  ngOnInit() {
    this.detectarPantalla();
  }

  @HostListener('window:resize')
  detectarPantalla() {
    this.esMovil = window.innerWidth <= 768;
  }

  cambiarPaso(direccion: number) {
    const total = this.pasos.length;
    this.indiceActual = Math.max(0, Math.min(this.indiceActual + direccion, total - 1));
  }
}
