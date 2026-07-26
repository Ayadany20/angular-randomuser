import { Component, OnInit, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RandomUserService } from '../../services/random-user';

@Component({
  selector: 'app-persona',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './persona.html',
  styleUrl: './persona.css',
})
export class Persona implements OnInit {

  private randomUserService = inject(RandomUserService);

  persona = signal<any>(null);

  ngOnInit(): void {
    this.obtenerPersona();
  }

  obtenerPersona(): void {
    this.randomUserService.obtenerPersona().subscribe({
      next: (respuesta) => {
        this.persona.set(respuesta.results[0]);
      },
      error: (error) => {
        console.error('Error al obtener la persona:', error);
      }
    });
  }
}