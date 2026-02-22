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
  data!: CuadernoData;

  constructor(private route: ActivatedRoute, private store: CuadernoStorageService) {
    // TODO:
    // 1) leer alumnoId
    this.alumnoId = this.route.snapshot.paramMap.get('alumnoId') ?? '';
    
    // 2) cargar data
    this.data = this.store.load(this.alumnoId);
  }

  guardar(): void {
    // TODO: store.save(alumnoId, data)
    this.store.save(this.alumnoId, this.data);
    alert('¡Cambios guardados!'); 
  }
}
