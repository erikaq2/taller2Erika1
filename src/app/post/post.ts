import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import axios from 'axios';

type Comment = {
  id: number;
  postId: number;
  name: string;
  email: string;
  body: string;
};

@Component({
  selector: 'app-post',
  imports: [CommonModule],
  templateUrl: './post.html',
  styleUrl: './post.css'
})
export class Post implements OnInit {
 comments: Comment[] = [];
  loading = false;
  error: string | null = null;

  ngOnInit() {
    this.loadComments();
  }

  async loadComments() {
    this.loading = true;
    this.error = null;

    try {
      // 🔹 Llamada con axios
      const response = await axios.get('https://jsonplaceholder.typicode.com/comments');
      this.comments = response.data.slice(0, 20); // Mostramos solo los primeros 20
    } catch (err: any) {
      this.error = err.message ?? 'Error desconocido';
    } finally {
      this.loading = false;
    }
  }

}
