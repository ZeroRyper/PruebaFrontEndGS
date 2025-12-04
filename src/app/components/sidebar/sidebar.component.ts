import { Component, HostListener, OnInit } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent implements OnInit {
  isOpen = false;

  ngOnInit() {
    this.checkScreenSize();
  }

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  // Ajusta el estado según el tamaño de pantalla
  private checkScreenSize() {
    this.isOpen = false;
  }

  toggleSidebar() {
    this.isOpen = !this.isOpen;
  }
}
