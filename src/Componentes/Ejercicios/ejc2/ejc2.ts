import { ChangeDetectorRef, Component } from '@angular/core';

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

@Component({
  selector: 'app-ejc2',
  standalone: true,
  templateUrl: './ejc2.html',
  styleUrl: './ejc2.scss',
})
export class Ejc2 {
  inputId = '1';

  loading = false;
  error = '';
  post: Post | null = null;

  constructor(private cdr: ChangeDetectorRef) {}

  async buscar(): Promise<void> {
    // TODO:
    // 1) limpiar error, post=null
    this.error = '';
    this.post = null;

    // 2) validar inputId (entero 1..100)
    const id = this.getParsedId();
    
    if(id === null || id < 1 || id > 100) {
      this.error = 'El ID deber ser un número entre 1 y 100';
      this.cdr.markForCheck();//Esto le indica a Angular que un componente y todos sus ancestros deben ser revisados en el próximo ciclo de detección de cambios. Para disparar un evente en el DOM
      return;
    }

    // 3) poner loading=true
    this.loading = true;
    this.cdr.markForCheck();

    // 4) fetch a la URL /posts/{id}
    try{
      //Hacemos el 4 una petición a la api
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );

      // 5) si response no ok => error
      if(!response.ok) {
        throw new Error('No se pudo obtener el post');
      }

      // 6) parsear JSON => this.post
      const data: Post = await response.json();
      this.post = data;

    }catch(err){
      //Capturamos el error (ya sea de red o parsing)
      this.error = 'Error al cargar el post';
    } finally {
      // 7) loading=false en finally
      this.loading = false;
      // 8) cdr.markForCheck() tras cambios
      this.cdr.markForCheck(); //Forzamos detención de cambios
    }
  }

  random(): void {
    // TODO: generar un número aleatorio 1..100, asignarlo a inputId y llamar buscar()
    const randomId = Math.floor(Math.random() * 100) + 1;
    this.inputId = String(randomId);
    this.buscar();
  }

  private getParsedId(): number | null {
    const raw = this.inputId.trim();
    if (!/^\d+$/.test(raw)) return null;
    return Number(raw);
  }
}