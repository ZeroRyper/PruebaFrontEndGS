import { Injectable } from '@angular/core';

export interface ClientMock {
  name: string;
  folioDate: string;
  folioSAC: string;
  folioMV: string;
  registered: boolean;
}

@Injectable({ providedIn: 'root' })
export class MockService {
  // Mock simple para pruebas locales
  getMockClient(): ClientMock {
    return {
      name: 'Luis Hernández',
      folioDate: '12 Mar, 2024 · 4:32 PM',
      folioSAC: '482-119-7843',
      folioMV: '00983451',
      registered: true
    };
  }

  // Imágenes dummy para cuando no hay archivos
  placeholders = {
    person: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'>
        <rect width='100%' height='100%' fill='#eceff3'/>
        <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
        font-size='34' fill='#7b8694'>Sin foto</text>
      </svg>`
    )}`,

    idFront: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'>
        <rect width='100%' height='100%' fill='#fff3e6'/>
        <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
        font-size='34' fill='#a27027'>Frente de ID</text>
      </svg>`
    )}`,

    idBack: `data:image/svg+xml;utf8,${encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='500'>
        <rect width='100%' height='100%' fill='#eaf5ef'/>
        <text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle'
        font-size='34' fill='#1d7d62'>Reverso</text>
      </svg>`
    )}`
  };
}
