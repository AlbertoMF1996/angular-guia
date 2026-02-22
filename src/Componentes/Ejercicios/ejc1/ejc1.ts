import { Component } from '@angular/core';

type TipoAviso = 'info' | 'warning' | 'urgente';

type Aviso = {
  id: number;
  texto: string;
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
  texto = '';
  tipo: TipoAviso = 'info';
  error = '';

  // Lista
  avisos: Aviso[] = [];

  togglePanel(): void {
    // TODO: alternar panelActivo (BOOLEANO)

    //Alternamos el estado del panel
    //Si está activo pasa a false
    this.panelActivo = !this.panelActivo;
  }

  agregarAviso(): void {
    // TODO:
    // 1) limpiar error
    this.error = '';

    // 2) validar texto (trim)
    const textoLimpio = this.texto.trim();

    // 3) si vacío => no hacer nada
    if(!textoLimpio) {
      return;
    }

    // 4) si longitud > 30 => error "Demasiado largo (máx 30)"
    if(textoLimpio.length > 30){
      this.error = 'Es demasiado largo (máx 30)';
      return;
    }
    // 5) si OK => push de aviso con id único y limpiar texto
    const nuevoAviso: Aviso = {
      id: Date.now(), //id único gracias al timestamp
      texto: textoLimpio,
      tipo: this.tipo, 
    }

    //Añadimos el nuevo aviso al array
    this.avisos.push(nuevoAviso);

    //Limpiamos el campo de texto tras arreglarlo
    this.texto = '';
  
  }

  eliminarAviso(id: number): void {
    // TODO: eliminar por id (filter)
    this.avisos = this.avisos.filter(aviso => aviso.id !== id);
  }

  trackById(_: number, a: Aviso): number {
    return a.id;
  }
}
