import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, NgZone } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Observable } from 'rxjs';
import { SummarizeService } from '../summarize.service';

@Component({
  selector: 'app-summarizer',
  standalone: true,  
  imports: [FormsModule, HttpClientModule, CommonModule],
  templateUrl: './summarizer.html',
  styleUrl: './summarizer.scss'
})
export class Summarizer {
  private apiUrl = 'http://127.0.0.1:8000/stream';

  constructor(private service: SummarizeService,
    private ngZone: NgZone  
  ) {}


  url: string = '';

  summary: string = '';   // ✅ plain string instead of Observable



  submitUrl() {
    if (!this.url.trim()) {
      this.summary = '⚠️ Please enter a valid URL.';
      return;
    }

  
    this.summary = '';

    this.service.getSummary(this.url).subscribe({
      next: (chunk: string) => {
         console.log('Got chunk:', chunk); 
        // ✅ accumulate chunks
       this.ngZone.run(() => {
          this.summary += chunk;
        });
      },
      complete: () => {
         console.log('✅ Stream complete');
         console.log(this.summary);
      },
      error: (err) => {
      
    this.summary = '❌ Error: ' + err;
      }
    });
  }

}
