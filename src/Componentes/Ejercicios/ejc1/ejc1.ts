import { Component } from '@angular/core';

type TipoAviso = 'info' | 'warning' | 'urgente';

type Aviso = {
  id: number;
  pata: string;
  tipo: TipoAviso;
};

@Component({
  selector: 'app-ejc1',
  standalone: true,
  templateUrl: './ejc1.html',
  styleUrl: './ejc1.scss',
})
export class Ejc1 {
  // Estado del panel
  panelActivo = true;

  // Form
  pata = '';
  tipo: TipoAviso = 'info';
  error = '';

  // Lista
  avisos: Aviso[] = [];

  togglePanel(): void {
    // if (this.panelActivo === false) {
    //   this.panelActivo = true;
    // } else {
    //   this.panelActivo = false;
    // }
    this.panelActivo = !this.panelActivo;
  }

  agregarAviso(): void {
    // TODO:
    // 1) limpiar error
    // 2) validar texto (trim)
    // 3) si vacío => no hacer nada
    // 4) si longitud > 30 => error "Demasiado largo (máx 30)"
    // 5) si OK => push de aviso con id único y limpiar texto
    this.error = '';
    this.pata = this.pata.trim();
    if (this.pata.length === 0) {
      return;
    }

    if (this.pata.length > 30) {
      this.error = 'Demasiado largo, máximo 30 carácteres';
      return;
    }

    const nuevoAviso = { id: Date.now(), pata: this.pata, tipo: this.tipo };
    this.avisos.push(nuevoAviso);
    this.pata = '';
  }

  eliminarAviso(id: number): void {
    // TODO: eliminar por id (filter)
    this.avisos = this.avisos.filter((avs) => avs.id !== id);
  }

  trackById(_: number, a: Aviso): number {
    return a.id;
  }
}
