import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NgIf, JsonPipe } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [NgIf, JsonPipe],
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.css'],
})
export class ModalComponent {
  @Input() open = false;
  @Input() payload: any;
  @Output() close = new EventEmitter<void>();

  onClose() {
    this.close.emit();
  }
}
