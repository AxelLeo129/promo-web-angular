/**
 * Formatea un objeto `Date` a una cadena con el formato "dd/mm/yyyy h:mm:ss".
 *
 * Esta función toma una fecha y devuelve una representación como cadena
 * con día, mes y año en formato de dos dígitos (con ceros a la izquierda),
 * seguido de la hora, minutos y segundos separados por dos puntos.
 *
 * Ejemplo de salida: `"12/12/2025 0:00:00"`
 *
 * @param {Date} date - La fecha que se desea formatear.
 * @returns {string} La fecha formateada como cadena en el formato "dd/mm/yyyy h:mm:ss".
 */
export function formatDateToCustomString(date: Date): string {
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Meses son 0-indexados
  const year = date.getFullYear();

  const hours = date.getHours();
  const minutes = date.getMinutes();
  const seconds = date.getSeconds();

  return `${day}/${month}/${year} ${hours}:${minutes}:${seconds}`;
}
