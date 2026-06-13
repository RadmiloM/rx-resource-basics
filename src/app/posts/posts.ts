import { JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged } from 'rxjs';

@Component({
  selector: 'app-posts',
  imports: [JsonPipe],
  templateUrl: './posts.html',
  styleUrl: './posts.css',
})
export class Posts {
  private http = inject(HttpClient)
  postId = signal(1)



  postResource = rxResource({
    params: () => ({ id: this.postId() }),
    stream: ({ params }: { params: { id: number } }) => {
      return this.http.get<{ userId: number, id: number, title: string, body: string }>(`https://jsonplaceholder.typicode.com/posts/${params.id}`)
    }
  })

  previousValue() {
    if (this.postId() <= 1) {
      this.postId.set(1)
      return;
    }
    this.postId.update((previous) => previous - 1)
  }

  nextValue() {
    this.postId.update((current) => current + 1);
  }
}
