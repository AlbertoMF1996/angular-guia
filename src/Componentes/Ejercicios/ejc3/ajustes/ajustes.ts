import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CuadernoStorageService, CuadernoData } from '../cuaderno-storage.service';

@Component({
  selector: 'app-cuaderno-ajustes',
  standalone: true,
  templateUrl: './ajustes.html',
  styleUrl: './ajustes.scss',
})
export class Ajustes {
  alumnoId = '';
  data: CuadernoData = {
    apodo: '',
    color: '',
    notas: [],
    updatedAt: '',
  };

  constructor(
    private route: ActivatedRoute,
    private store: CuadernoStorageService,
  ) {
    // ActivatedRoute es la info de la ruta actual / cuaderno/:alumnoId (padre) . ajustes (hijo)
    // TODO:
    // 1) leer alumnoId
    const id = this.route.parent?.snapshot.paramMap.get('alumnoId') ?? '999';
    this.alumnoId = id;

    // 2) cargar data
    this.data = this.store.load(this.alumnoId);
  }

  guardar(): void {
    const nuevaData: CuadernoData = {
      apodo: this.data.apodo,
      color: this.data.color,
      notas: [],
      updatedAt: '',
    };
    this.store.save(this.alumnoId, nuevaData);
    // TODO: store.save(alumnoId, data)
  }
}
