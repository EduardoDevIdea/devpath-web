import { ChangeDetectionStrategy, Component, OnInit, computed, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { RoadmapService } from '../../core/services/roadmap.service';
import { ProgressoService } from '../../core/services/progresso.service';
import { AuthService } from '../../core/services/auth.service';
import { ToastService } from '../../core/services/toast.service';
import { GuiaTechService, extractGuiaTechErrorMessage } from '../../core/services/guia-tech.service';
import { extractApiErrorMessage } from '../../core/api-error';
import { GuiaTechInfo } from '../../core/models/guia-tech.models';
import { RoadmapArea, RoadmapNivel, RoadmapTecnologia } from '../../core/models/api.models';
import { AreaUiMeta, getAreaUi } from '../../shared/area-ui';
import { IconComponent } from '../../shared/icon/icon.component';

const ANON_DRAFT_STORAGE_KEY = 'devpath_anon_draft';

interface AboutInfo {
  context: string;
  title: string;
  descricao: string;
}

interface GuiaTechState {
  tecnologia: string;
  loading: boolean;
  data: GuiaTechInfo | null;
  error: string | null;
}

interface AreaStats {
  completed: number;
  total: number;
  percent: number;
}

@Component({
  selector: 'app-home',
  imports: [NgClass, RouterLink, IconComponent],
  templateUrl: './home.component.html',
  host: {
    '(document:keydown.escape)': 'handleEscape()',
  },
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HomeComponent implements OnInit {
  private readonly roadmapService = inject(RoadmapService);
  private readonly progressoService = inject(ProgressoService);
  private readonly guiaTechService = inject(GuiaTechService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly areas = signal<RoadmapArea[]>([]);
  protected readonly loading = signal(true);
  protected readonly loadError = signal<string | null>(null);
  protected readonly expandedAreas = signal<Set<number>>(new Set());
  protected readonly selectedTechIds = signal<Set<number>>(new Set());
  protected readonly highlightedAreaId = signal<number | null>(null);
  protected readonly saving = signal(false);
  protected readonly about = signal<AboutInfo | null>(null);
  protected readonly guiaTech = signal<GuiaTechState | null>(null);
  private guiaTechRequestId = 0;

  protected readonly selectedCount = computed(() => this.selectedTechIds().size);

  protected readonly areaStats = computed<Map<number, AreaStats>>(() => {
    const selected = this.selectedTechIds();
    const result = new Map<number, AreaStats>();

    for (const area of this.areas()) {
      const uniqueTechIds = new Set<number>();
      for (const nivel of area.niveis) {
        for (const tech of nivel.tecnologias) {
          uniqueTechIds.add(tech.id);
        }
      }
      const total = uniqueTechIds.size;
      let completed = 0;
      selected.forEach((id) => {
        if (uniqueTechIds.has(id)) completed++;
      });
      result.set(area.areaId, {
        completed,
        total,
        percent: total > 0 ? Math.round((completed / total) * 100) : 0,
      });
    }

    return result;
  });

  ngOnInit(): void {
    this.loadRoadmap();
    this.loadSelection();
  }

  protected loadRoadmap(): void {
    this.loading.set(true);
    this.loadError.set(null);

    this.roadmapService.getRoadmap().subscribe({
      next: (areas) => {
        const sortedAreas = areas.map((area) => ({
          ...area,
          niveis: [...(area.niveis ?? [])].sort((a, b) => a.numero - b.numero),
        }));
        this.areas.set(sortedAreas);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        const message = extractApiErrorMessage(error, 'Não foi possível carregar as trilhas.');
        this.loadError.set(message);
        this.toast.show(message, 'warning');
      },
    });
  }

  protected areaUi(area: RoadmapArea): AreaUiMeta {
    return getAreaUi(area.nome, area.descricao);
  }

  protected statsFor(areaId: number): AreaStats {
    return this.areaStats().get(areaId) ?? { completed: 0, total: 0, percent: 0 };
  }

  protected isExpanded(areaId: number): boolean {
    return this.expandedAreas().has(areaId);
  }

  protected navigateToArea(areaId: number): void {
    const expanded = new Set(this.expandedAreas());
    expanded.add(areaId);
    this.expandedAreas.set(expanded);
    this.highlightedAreaId.set(null);

    setTimeout(() => {
      const targetEl = document.getElementById(`area-section-${areaId}`);
      if (!targetEl) return;

      const headerOffset = 84;
      const offsetPosition = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });

      this.highlightedAreaId.set(areaId);
      setTimeout(() => {
        if (this.highlightedAreaId() === areaId) {
          this.highlightedAreaId.set(null);
        }
      }, 1700);
    }, 0);
  }

  protected toggleArea(areaId: number): void {
    const expanded = new Set(this.expandedAreas());
    if (expanded.has(areaId)) {
      expanded.delete(areaId);
    } else {
      expanded.add(areaId);
    }
    this.expandedAreas.set(expanded);
  }

  protected collapseAllAreas(): void {
    this.expandedAreas.set(new Set());
  }

  protected gridCols(count: number): string {
    if (count <= 1) return 'grid-cols-1';
    if (count === 2) return 'grid-cols-1 sm:grid-cols-2';
    if (count === 3) return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';
    return 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4';
  }

  protected isSelected(techId: number): boolean {
    return this.selectedTechIds().has(techId);
  }

  protected toggleTech(techId: number): void {
    const next = new Set(this.selectedTechIds());
    if (next.has(techId)) {
      next.delete(techId);
    } else {
      next.add(techId);
    }
    this.selectedTechIds.set(next);

    if (!this.auth.user()) {
      localStorage.setItem(ANON_DRAFT_STORAGE_KEY, JSON.stringify([...next]));
    }
  }

  protected clearDraftSelections(): void {
    this.selectedTechIds.set(new Set());
    if (!this.auth.user()) {
      localStorage.removeItem(ANON_DRAFT_STORAGE_KEY);
    }
    this.toast.show('Seleções limpas.', 'info');
  }

  protected saveProgress(): void {
    const user = this.auth.user();

    if (!user || user.tipo !== 'usuario') {
      this.toast.show(
        user?.tipo === 'suporte'
          ? 'Entre como usuário para salvar seu progresso.'
          : 'Faça login para salvar seu progresso na tabela UsuarioTecnologia.',
        'warning'
      );
      if (!user) {
        this.router.navigate(['/login']);
      }
      return;
    }

    if (this.saving()) return;

    this.saving.set(true);
    this.progressoService.updateMe([...this.selectedTechIds()]).subscribe({
      next: (ids) => {
        this.saving.set(false);
        this.selectedTechIds.set(new Set(ids));
        this.toast.show(
          `Progresso salvo com sucesso (${ids.length} ${ids.length === 1 ? 'tecnologia' : 'tecnologias'})!`,
          'success'
        );
      },
      error: (error) => {
        this.saving.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível salvar o progresso.'), 'warning');
      },
    });
  }

  protected openAbout(area: RoadmapArea, level: RoadmapNivel, tech: RoadmapTecnologia): void {
    this.closeGuiaTech();
    this.about.set({
      context: `${area.nome} • ${level.nome}`,
      title: tech.nome,
      descricao: tech.descricao,
    });
  }

  protected closeAbout(): void {
    this.closeGuiaTech();
    this.about.set(null);
  }

  protected openGuiaTech(): void {
    const about = this.about();
    if (!about) return;
    this.loadGuiaTech(about.title);
  }

  protected retryGuiaTech(): void {
    const state = this.guiaTech();
    if (!state) return;
    this.loadGuiaTech(state.tecnologia);
  }

  protected closeGuiaTech(): void {
    this.guiaTechRequestId++;
    this.guiaTech.set(null);
  }

  protected handleEscape(): void {
    if (this.guiaTech()) {
      this.closeGuiaTech();
    } else if (this.about()) {
      this.closeAbout();
    }
  }

  protected guiaTechSearchUrl(tecnologia: string): string {
    return `https://www.google.com/search?q=${encodeURIComponent(`${tecnologia} tutorial documentação`)}`;
  }

  private loadGuiaTech(tecnologia: string): void {
    const requestId = ++this.guiaTechRequestId;
    this.guiaTech.set({
      tecnologia,
      loading: true,
      data: null,
      error: null,
    });

    this.guiaTechService.consultar(tecnologia).subscribe({
      next: (data) => {
        if (requestId !== this.guiaTechRequestId) return;
        this.guiaTech.set({
          tecnologia: data.tecnologia || tecnologia,
          loading: false,
          data,
          error: null,
        });
      },
      error: (error: unknown) => {
        if (requestId !== this.guiaTechRequestId) return;
        this.guiaTech.set({
          tecnologia,
          loading: false,
          data: null,
          error: extractGuiaTechErrorMessage(error, tecnologia),
        });
      },
    });
  }

  protected saveHint(): string {
    const user = this.auth.user();
    if (!user) {
      return 'Você está navegando como visitante. Faça login para salvar no banco.';
    }
    if (user.tipo === 'suporte') {
      return `Logado como suporte (${user.email}). Entre como usuário para salvar progresso.`;
    }
    return `Logado como ${user.email}. Clique em "Salvar progresso" para atualizar UsuarioTecnologia.`;
  }

  protected logout(): void {
    this.auth.logout();
    this.selectedTechIds.set(new Set(this.readAnonDraft()));
    this.toast.show('Você saiu da sua conta de usuário.', 'info');
  }

  private loadSelection(): void {
    const user = this.auth.user();

    if (user?.tipo === 'usuario') {
      this.progressoService.getMe().subscribe({
        next: (ids) => this.selectedTechIds.set(new Set(ids)),
        error: (error) => {
          this.toast.show(extractApiErrorMessage(error, 'Não foi possível carregar seu progresso.'), 'warning');
        },
      });
      return;
    }

    if (!user) {
      this.selectedTechIds.set(new Set(this.readAnonDraft()));
    } else {
      this.selectedTechIds.set(new Set());
    }
  }

  private readAnonDraft(): number[] {
    try {
      const raw = localStorage.getItem(ANON_DRAFT_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as unknown;
      if (!Array.isArray(parsed)) return [];
      return parsed.filter((value): value is number => typeof value === 'number');
    } catch {
      return [];
    }
  }
}
