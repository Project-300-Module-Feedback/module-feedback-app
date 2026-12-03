import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { ModuleItem, ModuleReviews, NewReview } from '../models/review';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ReviewapiService {
  private baseUrl = environment.baseURL;

  constructor(private http: HttpClient) {}

  modules = signal<ModuleItem[]>([]);
  moduleData = signal<ModuleReviews | null>(null);
  summary = signal<string>('');
  summaryLoading = signal<boolean>(false);
  errorMsg = signal<string>('');

  getModules() {
    this.http.get<ModuleItem[]>(`${this.baseUrl}modules`).subscribe({
      next: data => {
        this.modules.set(data);
        this.errorMsg.set('');
      },
      error: err => {
        // 403 = a lecturer account that isn't linked to a course yet
        if (err.status === 403) {
          this.errorMsg.set("Your account isn't linked to a course yet. Ask an admin to add your course.");
        } else {
          this.errorMsg.set("Database not active. Modules can't be loaded right now.");
        }
      }
    });
  }

  getModuleReviews(moduleId: string) {
    this.moduleData.set(null);
    this.summary.set('');
    this.http.get<ModuleReviews>(`${this.baseUrl}reviews/module/${moduleId}`).subscribe({
      next: data => {
        this.moduleData.set(data);
        this.errorMsg.set('');
      },
      error: () => this.errorMsg.set('Could not load reviews for this module.')
    });
  }

  getSummary(moduleId: string) {
    this.summaryLoading.set(true);
    this.http.get<{ summary: string }>(`${this.baseUrl}reviews/summary/${moduleId}`).subscribe({
      next: data => {
        this.summary.set(data.summary);
        this.summaryLoading.set(false);
      },
      error: err => {
        this.summary.set(err.error?.error || 'Could not make a summary right now.');
        this.summaryLoading.set(false);
      }
    });
  }

  // saves a student's review (the login token is added by the auth interceptor)
  addReview(review: NewReview) {
    return this.http.post<{ message: string; id: string }>(`${this.baseUrl}reviews`, review);
  }
}