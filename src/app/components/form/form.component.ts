import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { GeneralService } from '../../services/general.service';
import { SheetUser } from '../../models/interfaces/sheet-user';
import Swal from 'sweetalert2';
import { Store } from '../../models/interfaces/store';
import { formatDateToCustomString } from '../../utils/functions';
import { LoadingComponent } from '../loading/loading.component';
import { CommonModule } from '@angular/common';

/**
 * Componente de formulario principal para el registro de usuarios en Google Sheets.
 *
 * Este componente carga dinámicamente la lista de ferreterías desde Firestore
 * y permite registrar datos de un usuario en una hoja de cálculo mediante una función en la nube.
 */
@Component({
  selector: 'app-form',
  imports: [ReactiveFormsModule, LoadingComponent, CommonModule],
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss'
})
export class FormComponent implements OnInit {

  public form!: FormGroup;
  public stores: Store[] = [];
  public loading: boolean = true;

  /**
   * Constructor del componente. Inyecta el servicio general y configura el formulario.
   *
   * @param {GeneralService} generalService - Servicio que gestiona comunicación con Firestore y Google Sheets.
   */
  constructor(private generalService: GeneralService) {
    this.initForm();
  }

  /**
   * Ciclo de vida que se ejecuta al inicializar el componente.
   * Llama a la función para obtener las ferreterías desde la base de datos.
   */
  ngOnInit(): void {
    this.getStores();
  }

  /**
   * Obtiene la lista de ferreterías desde Firestore y actualiza el estado del componente.
   */
  getStores(): void {
    this.generalService.list('stores').then((res) => {
      this.stores = res as Store[];
      this.loading = false;
    });
  }

  /**
   * Inicializa el formulario reactivo con validaciones requeridas para cada campo.
   */
  initForm() {
    this.form = new FormGroup({
      nombre: new FormControl("", [Validators.required]),
      dui: new FormControl("", [Validators.required]),
      telefono: new FormControl("", [Validators.required, Validators.minLength(8), Validators.maxLength(8)]),
      ferreteria: new FormControl("", [Validators.required]),
      numeroDeFactura: new FormControl("", [Validators.required])
    });
  }

  /**
   * Envía los datos del formulario a la función de Google Sheets.
   * Muestra mensajes de éxito o error mediante SweetAlert y reinicia el formulario si es exitoso.
   */
  submit(): void {
    this.loading = true;
    const body: SheetUser = {
      nombre: this.form.value.nombre,
      dui: this.form.value.dui,
      telefono: this.form.value.telefono,
      ferreteria: this.form.value.ferreteria,
      numeroDeFactura: this.form.value.numeroDeFactura,
      fechaDeRegistro: formatDateToCustomString(new Date()),
    }
    this.generalService.postSheet<any, SheetUser>(body).then((res) => {
      Swal.fire({
        icon: 'success',
        title: 'Registro exitoso',
        text: 'El registro se ha guardado correctamente.',
        confirmButtonText: 'Aceptar'
      }).then(() => {
        this.form.reset();
      });
    }).catch((err) => {
      console.error(err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'No se pudo guardar el registro.',
        confirmButtonText: 'Aceptar'
      });
    }).finally(() => {
      this.loading = false;
    });
  }

}
