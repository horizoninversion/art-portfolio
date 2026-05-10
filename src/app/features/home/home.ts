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
      title: 'THE search',
    },
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.04.05 PM.jpeg',
      title: 'Niche',
    },
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.04.06 PM.jpeg',
      title: 'Shroom Doom',
    },
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.07.17 PM.jpeg',
      title: 'The Centre',
    },
    {
      src: 'assets/images/WhatsApp Image 2026-05-08 at 10.30.05 PM.jpeg',
      title: 'The Dawn',
    },    {
      src: 'src/assets/images/HERSÉxANIKI.png',
      title: 'HERSÉxANIKI',
    },    {
      src: 'src/assets/images/in gotham.webp',
      title: 'In Gotham',
    },    {
      src: 'src/assets/images/Knight of the Hadal.webp',
      title: 'KOTH',
    },    {
      src: 'src/assets/images/made for mumma.png',
      title: 'For Maa',
    },    {
      src: 'src/assets/images/Nefertiti eye nebula with small cluster of stars.png',
      title: 'Nefertiti',
    },    {
      src: 'src/assets/images/nulldefault.png',
      title: 'null_default',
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
