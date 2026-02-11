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

  constructor(
    private route: ActivatedRoute,
    private store: CuadernoStorageService,
  ) {
    // TODO:
    // 1) leer alumnoId desde route.parent
    const id = this.route.parent?.snapshot.paramMap.get('alumnoId') ?? '999';
    this.alumnoId = id;
    // 2) cargar data (this.data = store.load(alumnoId))
    this.data = this.store.load(this.alumnoId);
  }

  agregar(): void {
    // TODO:
    // 1) validar texto (no vacío, <= 40 chars)
    const t = this.texto.trim();

    if (!t) {
      this.error = 'El texto no puede estar vacio';
      return;
    }

    if (t.length > 40) {
      this.error = 'Maximo 40 caracteres';
      return;
    }

    this.error = '';


    // 2) push nota {id, texto, fecha}
    this.data.notas.push({
      id: Date.now(),
      texto: this.texto,
      fecha: new Date().toISOString(),
    });

    // 3) store.save(alumnoId, data)
    this.store.save(this.alumnoId, this.data);
    // 4) limpiar texto
    this.texto = '';
  }

  eliminar(id: number): void {
    // TODO:
    // filtrar notas y guardar
    this.data.notas = this.data.notas.filter(n => n.id !== id); //filter NO modifica el array original, devuelve otro
    //Reemplaza la lista de notas por la misma lista pero sin la nota que quiero borrar.
    this.store.save(this.alumnoId, this.data);
  }
}
