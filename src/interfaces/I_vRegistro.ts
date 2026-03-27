export interface I_vRegistro {
  onNuevaPersona(callback: () => void): void;
  reportar(persona: { nombre: string; sexo: string }): void;
  mostrarTotales(
    totalPersonas: number,
    totalMujeres: number,
    totalHombres: number,
     porcentajeHombres: number,
  ): void;
  mostrar(): void;
  ocultar(): void;
}

