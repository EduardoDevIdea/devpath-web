import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { ToastService, ToastType } from '../../core/services/toast.service';

@Component({
  selector: 'app-toast-container',
  imports: [NgClass],
  template: `
    <div class="fixed top-20 right-4 z-[70] flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      @for (toast of toastService.toasts(); track toast.id) {
        <div
          class="pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-sm font-medium transition-all cursor-pointer"
          [ngClass]="toastClasses(toast.type)"
          (click)="toastService.remove(toast.id)"
        >
          {{ toast.message }}
        </div>
      }
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ToastContainerComponent {
  protected readonly toastService = inject(ToastService);

  protected toastClasses(type: ToastType): string {
    switch (type) {
      case 'success':
        return 'bg-emerald-600 text-white';
      case 'warning':
        return 'bg-amber-500 text-white';
      default:
        return 'bg-slate-900 text-white';
    }
  }
}
