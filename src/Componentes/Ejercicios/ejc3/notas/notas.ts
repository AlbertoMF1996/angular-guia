import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CuadernoStorageService, CuadernoData } from '../cuaderno-storage.service';

@Component({
  selector: 'app-cuaderno-notas',
  standalone: true,
  templateUrl: './notas.html',
  styleUrl: './notas.scss',
})
export class Notas {
  alumnoId = '';
  data!: CuadernoData;

  texto = '';
  error = '';

  constructor(private route: ActivatedRoute, private store: CuadernoStorageService) {
    // TODO:
    // 1) leer alumnoId desde route.parent
    this.alumnoId = this.route.parent?.snapshot.paramMap.get('alumnoId') ?? '';
    // 2) cargar data (this.data = store.load(alumnoId))
    this.data = this.store.load(this.alumnoId);
  }

  agregar(): void {
    // TODO:
    // 1) validar texto (no vacío, <= 40 chars)
    this.error = '';
    const textoLimpio = this.texto.trim();

    if(!textoLimpio){
      this.error = 'El texto no puede estar vacío';
      return;
    }

    if(textoLimpio.length > 40){
      this.error = 'Máximo 40 carácteres';
      return;
    }

    // 2) push nota {id, texto, fecha}
    const nuevaNota = {
      id: Date.now(), 
      texto: textoLimpio,
      fecha: new Date().toISOString(),
    };

    this.data.notas.push(nuevaNota);

    // 3) store.save(alumnoId, data)
    this.store.save(this.alumnoId, this.data);

    // 4) limpiar texto
    this.texto = '';

  }

  eliminar(id: number): void {
    // TODO:
    // filtrar notas y guardar
    //Fitrar la nota por id
    this.data.notas = this.data.notas.filter(n => n.id !== id);

    //Guardar cambios
    this.store.save(this.alumnoId, this.data);

  }
}
