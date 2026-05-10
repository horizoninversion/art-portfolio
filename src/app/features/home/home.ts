import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  standalone: true,
  selector: 'app-home',
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css'],
})
export class Home {
  readonly images = [
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.04.04 PM.jpeg',
      title: 'Quiet Surface',
    },
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.04.05 PM.jpeg',
      title: 'Broken Horizon',
    },
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.04.06 PM.jpeg',
      title: 'Shroom Doom',
    },
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.07.17 PM.jpeg',
      title: 'Source of energy',
    },
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.30.05 PM.jpeg',
      title: 'The Dawn',
    },
  ];

  selectedImage: { src: string; title: string } | null = null;

  openImage(image: { src: string; title: string }) {
    this.selectedImage = image;
  }

  closeImage() {
    this.selectedImage = null;
  }
}
