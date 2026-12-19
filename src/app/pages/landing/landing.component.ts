import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IconComponent } from '../../shared/icon/icon.component';

@Component({
  selector: 'app-landing',
  imports: [RouterLink, IconComponent],
  template: `
    <div class="min-h-screen flex flex-col justify-between bg-gradient-to-b from-white via-slate-50 to-indigo-50/40">
      <header class="w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md sticky top-0 z-30">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a routerLink="/" class="flex items-center gap-2.5 group cursor-pointer" title="DevPath — Início">
            <div class="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm shadow-indigo-600/20 group-hover:bg-indigo-700 transition">
              <app-icon name="compass" class="w-5 h-5" />
            </div>
            <span class="font-extrabold text-xl tracking-tight text-slate-900">Dev<span class="text-indigo-600">Path</span></span>
          </a>

          <div class="flex items-center gap-2 sm:gap-3">
            <a
              routerLink="/suporte/login"
              class="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-slate-600 hover:text-indigo-600 border border-slate-200 hover:border-indigo-300 bg-white px-3 py-2 rounded-xl transition cursor-pointer"
              title="Acesso do suporte"
            >
              <app-icon name="shield" class="w-4 h-4" />
              <span>Suporte</span>
            </a>
            <a
              routerLink="/login"
              class="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 hover:bg-indigo-100 px-3.5 py-2 rounded-xl transition cursor-pointer"
            >
              <app-icon name="log-in" class="w-4 h-4" />
              <span>Fazer login</span>
            </a>
          </div>
        </div>
      </header>

      <main class="flex-1 flex flex-col justify-center">
        <section class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-20 sm:pb-24 text-center">
          <!--div class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs sm:text-sm font-semibold mb-6">
            <app-icon name="sparkles" class="w-4 h-4" />
            <span>Direcionamento claro para sua carreira em tecnologia</span>
          </div-->

          <h1 class="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight mb-6">
            Quer aprender programação, mas
            <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">não sabe por onde começar?</span>
          </h1>

          <p class="max-w-2xl mx-auto text-base sm:text-lg text-slate-600 leading-relaxed mb-10">
            O <strong>DevPath</strong> organiza as principais áreas da tecnologia em trilhas sequenciais e visuais. Descubra qual caminho combina com você, veja o que estudar em ordem recomendada — sem ficar preso a regras rígidas — e marque cada conquista no seu próprio ritmo.
          </p>

          <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              routerLink="/home"
              class="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] text-white font-bold text-lg shadow-lg shadow-indigo-600/25 transition cursor-pointer"
            >
              <span>Começar</span>
              <app-icon name="arrow-right" class="w-5 h-5" />
            </a>
            <span class="text-xs sm:text-sm text-slate-500 flex items-center gap-1.5">
              <app-icon name="check-circle-2" class="w-4 h-4 text-emerald-500" />
              Acesso imediato sem precisar criar conta
            </span>
          </div>

          <div class="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
              <div class="w-11 h-11 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold mb-4">
                <app-icon name="target" class="w-5 h-5" />
              </div>
              <h3 class="font-bold text-slate-900 text-lg mb-2">1. Escolha seu objetivo</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                Não conhece os termos técnicos? Responda o que você gostaria de construir e nós indicamos a área ideal para você.
              </p>
            </div>
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
              <div class="w-11 h-11 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center font-bold mb-4">
                <app-icon name="layers" class="w-5 h-5" />
              </div>
              <h3 class="font-bold text-slate-900 text-lg mb-2">2. Siga a ordem sugerida</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                Visualize os níveis passo a passo e veja lado a lado as linguagens ou frameworks equivalentes para escolher sua ferramenta.
              </p>
            </div>
            <div class="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-md transition">
              <div class="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold mb-4">
                <app-icon name="check-square" class="w-5 h-5" />
              </div>
              <h3 class="font-bold text-slate-900 text-lg mb-2">3. Marque sua evolução</h3>
              <p class="text-sm text-slate-600 leading-relaxed">
                Use os checkboxes para registrar o que você já domina e faça login para salvar seu progresso na sua conta.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer class="border-t border-slate-200 bg-white py-6">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>© 2026 DevPath — Plataforma de Guia de Estudos em Programação.</span>
          <span>Aprenda no seu ritmo, passo a passo.</span>
        </div>
      </footer>
    </div>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LandingComponent {}
