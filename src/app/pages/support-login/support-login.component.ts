import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { extractApiErrorMessage } from '../../core/api-error';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-support-login',
  imports: [FormsModule, RouterLink, IconComponent],
  template: `
    <div class="min-h-screen flex flex-col bg-slate-900">
      <header class="w-full border-b border-slate-800 bg-slate-950/60">
        <div class="w-full px-4 sm:px-8 h-16 flex items-center justify-between">
          <a routerLink="/home" class="flex items-center gap-2.5 cursor-pointer" title="Voltar para a Home">
            <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <app-icon name="compass" class="w-5 h-5" />
            </div>
            <span class="font-extrabold text-xl tracking-tight text-white">Dev<span class="text-indigo-400">Path</span> <span class="text-xs font-semibold text-slate-400 ml-1">Suporte</span></span>
          </a>
          <a routerLink="/home" class="text-sm font-semibold text-slate-300 hover:text-white transition cursor-pointer">
            Voltar para Home
          </a>
        </div>
      </header>

      <main class="flex-1 flex items-center justify-center p-4">
        <div class="bg-white w-full max-w-md rounded-2xl shadow-2xl p-6 sm:p-8 space-y-6">
          <div class="text-center space-y-2">
            <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
              <app-icon name="shield-check" class="w-6 h-6" />
            </div>
            <h1 class="text-2xl font-extrabold text-slate-900">Login de Suporte</h1>
            <p class="text-xs sm:text-sm text-slate-500">Acesso administrativo para gerenciar contas de suporte, áreas e tecnologias.</p>
          </div>

          <form (ngSubmit)="submit()" class="space-y-4">
            <div class="space-y-1">
              <label for="s-email" class="block text-xs font-semibold text-slate-700">E-mail (Login) *</label>
              <input
                id="s-email"
                name="email"
                type="email"
                [(ngModel)]="form.email"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div class="space-y-1">
              <label for="s-senha" class="block text-xs font-semibold text-slate-700">Senha *</label>
              <input
                id="s-senha"
                name="senha"
                type="password"
                [(ngModel)]="form.senha"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <p class="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
              Conta padrão de teste: <strong class="font-mono">suporte@email.com</strong> / <strong class="font-mono">123</strong>
            </p>

            <button
              type="submit"
              [disabled]="submitting()"
              class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition cursor-pointer"
            >
              {{ submitting() ? 'Aguarde...' : 'Entrar no Painel de Suporte' }}
            </button>
          </form>
        </div>
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportLoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected submitting = signal(false);
  protected form = {
    email: 'suporte@email.com',
    senha: '123',
  };

  protected submit(): void {
    if (this.submitting()) return;

    const email = this.form.email.trim().toLowerCase();
    const senha = this.form.senha;

    if (!email || !senha) {
      this.toast.show('Preencha e-mail e senha.', 'warning');
      return;
    }

    this.submitting.set(true);
    this.auth.loginSuporte({ email, senha }).subscribe({
      next: (session) => {
        this.submitting.set(false);
        this.toast.show(`Acesso autorizado: ${session.nome}`, 'success');
        this.router.navigate(['/suporte']);
      },
      error: (error) => {
        this.submitting.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Credenciais de suporte inválidas.'), 'warning');
      },
    });
  }
}
