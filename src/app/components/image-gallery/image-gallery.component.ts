import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-image-gallery',
  standalone: true,
  imports: [NgFor],
  templateUrl: './image-gallery.component.html',
  styleUrls: ['./image-gallery.component.css']
})
export class ImageGalleryComponent implements OnChanges {

  @Input() images: string[] = [];
  @Input() galleryType: string = '';

  ngOnChanges(changes: SimpleChanges) {
    // Forzamos refresh cuando cambian las imágenes o el tipo
    if (changes['images'] || changes['galleryType']) {
      // NO necesitamos código extra, pero esto obliga a Angular a hacer rerender real
    }
  }
}
