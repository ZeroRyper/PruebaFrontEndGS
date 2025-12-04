import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgClass } from '@angular/common';
import { ImageGalleryComponent } from '../image-gallery/image-gallery.component';
import { ModalComponent } from '../modal/modal.component';

@Component({
  selector: 'app-main-content',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    NgClass,
    ImageGalleryComponent,
    ModalComponent
  ],
  templateUrl: './main-content.component.html',
  styleUrls: ['./main-content.component.css']
})
export class MainContentComponent implements OnInit {

  @Output() progressChange = new EventEmitter<number>();

  progress: number = 0;

  client = {
    name: 'Nombre del Cliente',
    folioDate: '2025-01-01',
    folioSAC: 'SAC123',
    folioMV: 'MV999',
    registered: true
  };

  galleryType: string = 'Identificación';
  images: string[] = [];

  form: FormGroup;

  selectedExternal: string | null = null;

  modalOpen = false;
  payload: any = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      idDigitized: [null, Validators.required],
      bothMatch: [null, Validators.required],
      vigencia: [null, Validators.required],
      respuesta: [null, Validators.required],
      motivo: [null, Validators.required],
      observaciones: ['', Validators.required],
      linkExterno: ['', Validators.required],
      expediente: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.setGalleryTo(this.galleryType);

    this.form.valueChanges.subscribe(() => this.updateProgress());
    this.updateProgress();
  }

  updateProgress() {
    const fields = [
      this.form.value.idDigitized,
      this.form.value.bothMatch,
      this.form.value.vigencia,
      this.form.value.respuesta,
      this.form.value.motivo,
      this.form.value.linkExterno,
      this.form.value.expediente,
      this.form.value.observaciones
    ];

    const total = fields.length;
    const answered = fields.filter(v => v !== null && v !== '').length;

    const pct = Math.round((answered / total) * 100);

    this.progress = pct;
    this.progressChange.emit(pct);
  }

  selectExternal(type: string) {
    this.selectedExternal = type;

    this.form.patchValue({
      linkExterno: type
    });

    this.updateProgress();
  }

  setGalleryTo(type: string) {
    this.galleryType = type;
    this.images = [
      `/assets/${type}/img1.jpg`,
      `/assets/${type}/img2.jpg`
    ];
  }

  toggleCheck(field: string, value: string) {
    const current = this.form.get(field)?.value;
    if (current === value) {
      this.form.patchValue({ [field]: null });
    } else {
      this.form.patchValue({ [field]: value });
    }
    this.updateProgress();
  }

  finalize() {
    if (this.form.invalid) {
      alert('Debes completar todos los campos requeridos antes de finalizar.');
      this.form.markAllAsTouched();
      return;
    }

    const filledFields = Object.entries(this.form.value)
      .filter(([_, value]) => value !== null && value !== '')
      .reduce((acc, [key, value]) => ({ ...acc, [key]: value }), {});

    this.payload = {
      completado: this.progress + '%',
      totalCampos: Object.keys(this.form.value).length,
      camposLlenados: Object.keys(filledFields).length,

      // detalle de los campos llenados
      camposLlenadosDetalle: filledFields,

      // formulario completo
      formulario: { ...this.form.value },

      // datos visuales
      galeriaSeleccionada: this.galleryType,
      imagenesMostradas: this.images,

      // externo seleccionado
      externoSeleccionado: this.selectedExternal
    };

    this.modalOpen = true;
  }

  closeModal() {
    this.modalOpen = false;
  }
}
