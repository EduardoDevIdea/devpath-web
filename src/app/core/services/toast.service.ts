import { Injectable, signal } from '@angular/core';

export type ToastType = 'success' | 'warning' | 'info';

export interface Toast {
  id: number;
  message: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 1;
  readonly toasts = signal<Toast[]>([]);

  show(message: string, type: ToastType = 'info'): void {
    const id = this.nextId++;
    this.toasts.update((list) => [...list, { id, message, type }]);
    setTimeout(() => this.remove(id), 3200);
  }

  remove(id: number): void {
    this.toasts.update((list) => list.filter((toast) => toast.id !== id));
  }
}
