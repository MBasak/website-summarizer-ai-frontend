import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class SummarizeService {
  private apiUrl = 'http://127.0.0.1:8000/stream';

  getSummary(url: string): Observable<string> {
    return new Observable<string>((observer) => {
      fetch(`${this.apiUrl}?url=${encodeURIComponent(url)}`)
        .then(response => {
          if (!response.body) {
            observer.error('❌ No response body');
            return;
          }

          const reader = response.body.getReader();
          const decoder = new TextDecoder();

          const read = async () => {
            try {
              while (true) {
                const { done, value } = await reader.read();
                if (done) {
                  observer.complete();   // ✅ finish when done
                  break;
                }
                observer.next(decoder.decode(value, { stream: true }));
              }
            } catch (err) {
              observer.error(err);
            }
          };

          read();
        })
        .catch(err => observer.error(err));
    });
  }
}