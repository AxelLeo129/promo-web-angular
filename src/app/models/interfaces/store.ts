/**
 * Representa una ferretería o tienda disponible para selección dentro del sistema.
 *
 * Esta interfaz se utiliza para modelar los datos de una tienda, incluyendo
 * su identificador único, nombre visible y valor que puede ser utilizado como clave.
 */
export interface Store {
  id: string;
  name: string;
  value: string;
}
