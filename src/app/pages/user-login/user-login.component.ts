import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { extractApiErrorMessage } from '../../core/api-error';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-user-login',
  imports: [FormsModule, RouterLink, IconComponent],
  template: `
    <div class="min-h-screen flex flex-col bg-slate-50">
      <header class="w-full bg-white border-b border-slate-200">
        <div class="w-full px-4 sm:px-8 h-16 flex items-center justify-between">
          <a routerLink="/home" class="flex items-center gap-2.5 cursor-pointer" title="Voltar para as trilhas">
            <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <app-icon name="compass" class="w-5 h-5" />
            </div>
            <span class="font-extrabold text-xl tracking-tight text-slate-900">Dev<span class="text-indigo-600">Path</span></span>
          </a>
          <a routerLink="/home" class="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition cursor-pointer">
            Voltar para as trilhas
          </a>
        </div>
      </header>

      <main class="flex-1 flex items-center justify-center p-4">
        <div class="bg-white w-full max-w-md rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8 space-y-6">
          <div class="text-center space-y-2">
            <div class="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto">
              <app-icon name="user-circle" class="w-6 h-6" />
            </div>
            <h1 class="text-2xl font-extrabold text-slate-900">
              {{ isRegisterMode() ? 'Criar Conta de Usuário' : 'Login do Usuário' }}
            </h1>
            <p class="text-xs sm:text-sm text-slate-500">
              {{ isRegisterMode() ? 'Cadastre-se para salvar suas tecnologias aprendidas na sua conta.' : 'Entre para acessar seu painel e salvar suas tecnologias aprendidas.' }}
            </p>
          </div>

          <form (ngSubmit)="submit()" class="space-y-4">
            @if (isRegisterMode()) {
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="space-y-1">
                  <label for="u-nome" class="block text-xs font-semibold text-slate-700">Nome *</label>
                  <input
                    id="u-nome"
                    name="nome"
                    type="text"
                    [(ngModel)]="form.nome"
                    placeholder="Ex: Maria"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div class="space-y-1">
                  <label for="u-sobrenome" class="block text-xs font-semibold text-slate-700">Sobrenome *</label>
                  <input
                    id="u-sobrenome"
                    name="sobrenome"
                    type="text"
                    [(ngModel)]="form.sobrenome"
                    placeholder="Ex: Silva"
                    class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>
            }

            <div class="space-y-1">
              <label for="u-email" class="block text-xs font-semibold text-slate-700">E-mail (Login) *</label>
              <input
                id="u-email"
                name="email"
                type="email"
                [(ngModel)]="form.email"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div class="space-y-1">
              <label for="u-senha" class="block text-xs font-semibold text-slate-700">Senha *</label>
              <input
                id="u-senha"
                name="senha"
                type="password"
                [(ngModel)]="form.senha"
                class="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            @if (isRegisterMode()) {
              <p class="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                A senha deve ter ao menos 3 caracteres. Após o cadastro você será autenticado automaticamente.
              </p>
            } @else {
              <p class="text-[11px] text-slate-500 bg-slate-50 border border-slate-200 rounded-xl p-2.5">
                Conta padrão de teste: <strong class="font-mono">usuario@email.com</strong> / <strong class="font-mono">123</strong><br />
                Também disponíveis: <strong class="font-mono">usuariox@email.com</strong> / <strong class="font-mono">123</strong> e <strong class="font-mono">usuarioY@email.com</strong> / <strong class="font-mono">123</strong>
              </p>
            }

            <button
              type="submit"
              [disabled]="submitting()"
              class="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 disabled:cursor-not-allowed text-white font-semibold text-sm shadow-md shadow-indigo-600/20 transition cursor-pointer"
            >
              {{ submitting() ? 'Aguarde...' : (isRegisterMode() ? 'Cadastrar e Entrar' : 'Entrar no Painel do Usuário') }}
            </button>

            <div class="text-center pt-1">
              <button
                type="button"
                (click)="toggleMode()"
                class="text-xs font-semibold text-indigo-600 hover:underline cursor-pointer"
              >
                {{ isRegisterMode() ? 'Já tem conta? Fazer login' : 'Não tem conta? Cadastre-se' }}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UserLoginComponent {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected mode = signal<'login' | 'register'>('login');
  protected submitting = signal(false);
  protected form = {
    nome: '',
    sobrenome: '',
    email: 'usuario@email.com',
    senha: '123',
  };

  protected isRegisterMode(): boolean {
    return this.mode() === 'register';
  }

  protected toggleMode(): void {
    if (this.mode() === 'login') {
      this.mode.set('register');
      this.form = { nome: '', sobrenome: '', email: '', senha: '' };
    } else {
      this.mode.set('login');
      this.form = { nome: '', sobrenome: '', email: 'usuario@email.com', senha: '123' };
    }
  }

  protected submit(): void {
    if (this.submitting()) return;

    const nome = this.form.nome.trim();
    const sobrenome = this.form.sobrenome.trim();
    const email = this.form.email.trim().toLowerCase();
    const senha = this.form.senha;

    if (!email || !senha) {
      this.toast.show('Preencha e-mail e senha.', 'warning');
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      this.toast.show('Informe um e-mail válido.', 'warning');
      return;
    }

    if (this.isRegisterMode()) {
      if (!nome || !sobrenome) {
        this.toast.show('Preencha nome e sobrenome.', 'warning');
        return;
      }
      if (senha.length < 3) {
        this.toast.show('A senha deve ter ao menos 3 caracteres.', 'warning');
        return;
      }
    }

    this.submitting.set(true);
    const request$ = this.isRegisterMode()
      ? this.auth.registerUsuario({ nome, sobrenome, email, senha })
      : this.auth.loginUsuario({ email, senha });

    request$.subscribe({
      next: (session) => {
        this.submitting.set(false);
        this.toast.show(`Bem-vindo(a), ${session.nome}!`, 'success');
        this.router.navigate(['/home']);
      },
      error: (error) => {
        this.submitting.set(false);
        this.toast.show(
          extractApiErrorMessage(
            error,
            this.isRegisterMode() ? 'Não foi possível cadastrar o usuário.' : 'E-mail ou senha inválidos.'
          ),
          'warning'
        );
      },
    });
  }
}
