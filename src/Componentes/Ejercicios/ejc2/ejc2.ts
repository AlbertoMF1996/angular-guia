import { ChangeDetectorRef, Component } from '@angular/core';

type Post = {
  //tipo de dato con una serie de propiedades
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
  post: Post | null = null; //post puede ser un Post o puede ser null

  constructor(private cdr: ChangeDetectorRef) {} //ChangeDetectorRef es una clase de Angular que te deja “avisar” a Angular de que revise el componente y actualice la vista.

  async buscar(): Promise<void> {
    // TODO:
    // 1) limpiar error, post=null
    this.error = '';
    this.post = null;
    this.cdr.markForCheck(); //verifica que el componente tiene cambios  y vuelve a pintar . cdr -> propiedad del componente creada en el constructor

    // 2) validar inputId (entero 1..100)
    const id = this.getParsedId(); //Para que esto funcione, solo necesitas que exista inputId en el componente y que el HTML lo actualice.
    if (id === null || id < 1 || id > 100) {
      this.error = 'ID invalido. Debe ser un numero entero entre 1 y 100.';
      this.cdr.markForCheck();
      return; // este return tiene sentido porque hay "buscar()" en el boton
    }

    // 3) poner loading=true
    this.loading = true; //al darle a buscar pasa a true, disable boton  ientras esta loading
    this.cdr.markForCheck();

    // 4) fetch a la URL /posts/{id}
    try {
      const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
      // 5) si response no ok => error
      if (!res.ok) {
        this.error = 'Error HTTP ${res.status}: no se pudo cargar el post.';
        this.cdr.markForCheck();
        return;
      }
      // 6) parsear JSON => this.post
      const data = (await res.json()) as Post;
      this.post = data;
      this.cdr.markForCheck();
    } catch (e) {
      //error de red /fetch
      this.error = 'Error de red. Intantalo de nuevo.';
      this.cdr.markForCheck();
    } finally {
      // 7) loading=false en finally
      this.loading = false;
      // 8) cdr.markForCheck() tras cambios
      this.cdr.markForCheck();
    }
  }

  random(): void {
    // TODO: generar un número aleatorio 1..100, asignarlo a inputId y llamar buscar()
    const n = Math.floor(Math.random() * 100) + 1;
    this.inputId = String(n);
    this.buscar();
  }

  private getParsedId(): number | null {
    const raw = this.inputId.trim();
    if (!/^\d+$/.test(raw)) return null;
    return Number(raw);
  }
}
