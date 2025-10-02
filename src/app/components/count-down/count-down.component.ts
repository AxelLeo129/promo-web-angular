import { Component, OnDestroy, OnInit } from '@angular/core';
import { interval, Subscription } from 'rxjs';
import { GeneralService } from '../../services/general.service';
import { Config } from '../../models/interfaces/firebase';

/**
 * Componente que muestra un contador regresivo hasta una fecha específica.
 *
 * La fecha objetivo se obtiene desde Firestore (colección `config`, documento `fechaSorteo`).
 * El componente actualiza los valores de días, horas, minutos y segundos cada segundo.
 */
@Component({
  selector: 'app-count-down',
  imports: [],
  templateUrl: './count-down.component.html',
  styleUrl: './count-down.component.scss'
})
export class CountDownComponent implements OnInit, OnDestroy {

  targetDate!: Date;
  remaining = { days: 0, hours: 0, minutes: 0, seconds: 0 };
  private sub!: Subscription;

  /**
   * Inyección del servicio general para obtener datos desde Firestore.
   *
   * @param {GeneralService} generalService - Servicio que accede a documentos en Firestore.
   */
  constructor(private generalService: GeneralService) { }

  /**
   * Hook de ciclo de vida que se ejecuta al inicializar el componente.
   * Llama a la función para obtener la fecha objetivo desde Firestore.
   */
  ngOnInit(): void {
    this.getDate();
  }

  /**
   * Hook de ciclo de vida que se ejecuta al destruir el componente.
   * Cancela la suscripción al intervalo para evitar fugas de memoria.
   */
  ngOnDestroy(): void {
    this.sub.unsubscribe();
  }

  /**
   * Obtiene la fecha objetivo del sorteo desde Firestore.
   * Inicia el contador y la suscripción al intervalo de actualización.
   */
    getDate(): void {
      this.generalService.getDocument('config', 'fechaSorteo').then((response) => {
        const config: Config = response.data() as Config;
        this.targetDate = new Date(config['value']);
        this.updateCountdown(); // inicial
        this.sub = interval(1000).subscribe(() => this.updateCountdown());
      });
  }

  /**
   * Calcula y actualiza la diferencia entre la fecha actual y la fecha objetivo.
   * Si el tiempo se agota, detiene la suscripción.
   */
  updateCountdown(): void {
    const now = new Date().getTime();
    const target = this.targetDate.getTime();
    const diff = target - now;

    if (diff <= 0) {
      this.remaining = { days: 0, hours: 0, minutes: 0, seconds: 0 };
      this.sub.unsubscribe(); // detener cuando finalice
      return;
    }

    const seconds = Math.floor(diff / 1000) % 60;
    const minutes = Math.floor(diff / (1000 * 60)) % 60;
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    this.remaining = { days, hours, minutes, seconds };
  }

}
