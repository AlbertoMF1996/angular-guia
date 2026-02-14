import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './confirm-modal.html',
  styleUrl: './confirm-modal.scss',
})
export class ConfirmModal {
  @Input() abierto = false;
  @Input() titulo = 'Confirmación';
  @Input() mensaje = '¿Seguro que quieres continuar?';
  @Input() tipo: 'warning' | 'info' = 'info';
  //tipo: -> es la propiedad que existirá en la clase
  //'warning' | 'info' -> solo permite esos 2 valores
  // 'info' -> si el padre No manda nada, sera 'info' por defecto

  //en este caso el hijo ya acepta: tipo="warning" o tipo="info".

  @Input() textoConfirmar = 'Sí, borrar';
  @Input() textoCancelar = 'Cancelar';

  @Output() confirmar = new EventEmitter<void>();
  @Output() cancelar = new EventEmitter<void>();

  onBackdropClick(): void {
    // click fuera del modal => cancelar
    this.cancelar.emit();
  }

  onCancel(): void {
    this.cancelar.emit();
  }

  onConfirm(): void {
    this.confirmar.emit();
  }
}
