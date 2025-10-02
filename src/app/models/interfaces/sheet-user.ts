/**
 * Representa un usuario cuyos datos serán enviados y almacenados en Google Sheets.
 *
 * Esta interfaz define la estructura de los datos recolectados desde el formulario
 * y enviados al backend (por ejemplo, una función de Firebase que interactúa con Google Sheets).
 */
export interface SheetUser {
  nombre: string;
  dui: string;
  telefono: number;
  ferreteria: string;
  numeroDeFactura: number;
  fechaDeRegistro: string;
}
