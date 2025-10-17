import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import axios from 'axios'; // 🔹 Importamos axios

type User = {
  id: number;
  name: string;
  username: string;
  email: string;
};

@Component({
  selector: 'app-users',
  imports: [CommonModule],
  templateUrl: './users.html',
  styleUrl: './users.css',
})
export class Users implements OnInit {
  users: User[] = []; // Lista de usuarios
  loading = false; // Estado de carga
  error: string | null = null; // Estado de error

  ngOnInit() {
    this.loadUsers(); // Cargar usuarios cuando el componente se inicia
  }

  async loadUsers() {
    this.loading = true;
    this.error = null;

    try {
      // 🔹 Hacemos la petición con axios.get()
      const response = await axios.get('https://jsonplaceholder.typicode.com/users');
      this.users = response.data; // axios ya convierte la respuesta en JSON automáticamente
    } catch (err: any) {
      this.error = err.message ?? 'Error desconocido';
    } finally {
      this.loading = false;
    }
  }
}
