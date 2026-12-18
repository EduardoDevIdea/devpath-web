import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from '@angular/core';
import { NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { catchError, forkJoin, of } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { RoadmapService } from '../../core/services/roadmap.service';
import { SuporteAdminService } from '../../core/services/suporte-admin.service';
import { ToastService } from '../../core/services/toast.service';
import { extractApiErrorMessage } from '../../core/api-error';
import {
  AreaRequest,
  AreaResponse,
  NivelAreaRequest,
  NivelAreaResponse,
  SuporteResponse,
  TecnologiaAreaResponse,
  TecnologiaRequest,
  TecnologiaResponse,
} from '../../core/models/api.models';
import { IconComponent } from '../../shared/icon/icon.component';

type SupportTab = 'suporte' | 'areas' | 'tecnologias';
type CrudKind = 'suporte' | 'area' | 'nivel' | 'link' | 'tecnologia';

interface CrudModalState {
  kind: CrudKind;
  id: number | null;
  title: string;
  areaId?: number;
  areaNome?: string;
}

interface LevelsModalState {
  area: AreaResponse;
  niveis: NivelAreaResponse[];
}

interface TechsModalState {
  area: AreaResponse;
  links: TecnologiaAreaResponse[];
  niveis: NivelAreaResponse[];
}

interface ConfirmModalState {
  title: string;
  message: string;
}

interface AreaCount {
  niveis: number;
  tecnologias: number;
}

@Component({
  selector: 'app-support-panel',
  imports: [NgClass, FormsModule, RouterLink, IconComponent],
  templateUrl: './support-panel.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SupportPanelComponent implements OnInit {
  private readonly admin = inject(SuporteAdminService);
  private readonly roadmapService = inject(RoadmapService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);
  protected readonly auth = inject(AuthService);

  protected readonly tab = signal<SupportTab>('suporte');
  protected readonly loadingSuportes = signal(false);
  protected readonly loadingAreas = signal(false);
  protected readonly loadingTecnologias = signal(false);

  protected readonly suportes = signal<SuporteResponse[]>([]);
  protected readonly areas = signal<AreaResponse[]>([]);
  protected readonly tecnologias = signal<TecnologiaResponse[]>([]);
  protected readonly areaCounts = signal<Map<number, AreaCount>>(new Map());

  protected readonly crudModal = signal<CrudModalState | null>(null);
  protected readonly levelsModal = signal<LevelsModalState | null>(null);
  protected readonly techsModal = signal<TechsModalState | null>(null);
  protected readonly confirmModal = signal<ConfirmModalState | null>(null);
  protected readonly saving = signal(false);

  private confirmAction: (() => void) | null = null;

  protected form = {
    suporte: { nome: '', sobrenome: '', email: '', senha: '' },
    area: { nome: '', descricao: '' },
    nivel: { numero: 1, nome: '', dica: '' },
    link: { tecnologiaId: 0, nivelId: 0 },
    tecnologia: { nome: '', descricao: '' },
  };

  ngOnInit(): void {
    this.loadSuportes();
    this.loadAreas();
    this.loadTecnologias();
  }

  // ---------------------------------------------------------------------------
  // Navegação e dados
  // ---------------------------------------------------------------------------
  protected switchTab(tab: SupportTab): void {
    this.tab.set(tab);
    this.crudModal.set(null);
    if (tab === 'suporte') this.loadSuportes();
    else if (tab === 'areas') this.loadAreas();
    else this.loadTecnologias();
  }

  protected tabButtonClass(tab: SupportTab): string {
    return this.tab() === tab
      ? 'px-4 py-3 text-sm font-bold border-b-2 border-indigo-600 text-indigo-600 transition whitespace-nowrap inline-flex items-center gap-2 cursor-pointer'
      : 'px-4 py-3 text-sm font-semibold border-b-2 border-transparent text-slate-500 hover:text-slate-800 transition whitespace-nowrap inline-flex items-center gap-2 cursor-pointer';
  }

  protected supportFullName(): string {
    const user = this.auth.user();
    return user ? `${user.nome} ${user.sobrenome}`.trim() : 'Suporte';
  }

  protected supportInitial(): string {
    const user = this.auth.user();
    return (user?.nome?.charAt(0) ?? 'S').toUpperCase();
  }

  protected logoutSupport(): void {
    this.auth.logout();
    this.toast.show('Você saiu do Painel de Suporte.', 'info');
    this.router.navigate(['/home']);
  }

  protected loadSuportes(): void {
    this.loadingSuportes.set(true);
    this.admin.listSuportes().subscribe({
      next: (list) => {
        this.suportes.set(list);
        this.loadingSuportes.set(false);
      },
      error: (error) => {
        this.loadingSuportes.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível carregar os suportes.'), 'warning');
      },
    });
  }

  protected loadAreas(): void {
    this.loadingAreas.set(true);
    forkJoin({
      areas: this.admin.listAreas(),
      roadmap: this.roadmapService.getRoadmap().pipe(catchError(() => of([]))),
    }).subscribe({
      next: ({ areas, roadmap }) => {
        const counts = new Map<number, AreaCount>();
        for (const area of areas) {
          const roadmapArea = roadmap.find((item) => item.areaId === area.id);
          const niveis = roadmapArea?.niveis.length ?? 0;
          let tecnologias = 0;
          roadmapArea?.niveis.forEach((nivel) => {
            tecnologias += nivel.tecnologias.length;
          });
          counts.set(area.id, { niveis, tecnologias });
        }
        this.areas.set(areas);
        this.areaCounts.set(counts);
        this.loadingAreas.set(false);
      },
      error: (error) => {
        this.loadingAreas.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível carregar as áreas.'), 'warning');
      },
    });
  }

  protected loadTecnologias(): void {
    this.loadingTecnologias.set(true);
    this.admin.listTecnologias().subscribe({
      next: (list) => {
        this.tecnologias.set(list);
        this.loadingTecnologias.set(false);
      },
      error: (error) => {
        this.loadingTecnologias.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível carregar as tecnologias.'), 'warning');
      },
    });
  }

  protected countLevels(areaId: number): number {
    return this.areaCounts().get(areaId)?.niveis ?? 0;
  }

  protected countTechs(areaId: number): number {
    return this.areaCounts().get(areaId)?.tecnologias ?? 0;
  }

  protected linkLevels(): NivelAreaResponse[] {
    return this.techsModal()?.niveis ?? [];
  }

  // ---------------------------------------------------------------------------
  // Modais genéricos
  // ---------------------------------------------------------------------------
  protected closeCrud(): void {
    this.crudModal.set(null);
  }

  protected closeLevelsModal(): void {
    this.levelsModal.set(null);
    this.crudModal.set(null);
  }

  protected closeTechsModal(): void {
    this.techsModal.set(null);
    this.crudModal.set(null);
  }

  protected openConfirm(title: string, message: string, action: () => void): void {
    this.confirmAction = action;
    this.confirmModal.set({ title, message });
  }

  protected closeConfirm(): void {
    this.confirmAction = null;
    this.confirmModal.set(null);
  }

  protected runConfirm(): void {
    const action = this.confirmAction;
    this.closeConfirm();
    action?.();
  }

  // ---------------------------------------------------------------------------
  // CRUD Suporte
  // ---------------------------------------------------------------------------
  protected openSuporteForm(record?: SuporteResponse): void {
    this.form.suporte = record
      ? { nome: record.nome, sobrenome: record.sobrenome, email: record.email, senha: '' }
      : { nome: '', sobrenome: '', email: '', senha: '' };
    this.crudModal.set({
      kind: 'suporte',
      id: record?.id ?? null,
      title: record ? 'Editar Suporte' : 'Novo Suporte',
    });
  }

  protected saveSuporte(): void {
    if (this.saving()) return;
    const modal = this.crudModal();
    if (!modal || modal.kind !== 'suporte') return;

    const nome = this.form.suporte.nome.trim();
    const sobrenome = this.form.suporte.sobrenome.trim();
    const email = this.form.suporte.email.trim().toLowerCase();
    const senha = this.form.suporte.senha;

    if (!nome || !sobrenome || !email) {
      this.toast.show('Preencha nome, sobrenome e e-mail.', 'warning');
      return;
    }
    if (!this.isValidEmail(email)) {
      this.toast.show('Informe um e-mail válido.', 'warning');
      return;
    }
    if (modal.id === null && !senha) {
      this.toast.show('Informe a senha do novo suporte.', 'warning');
      return;
    }
    if (senha && senha.length < 3) {
      this.toast.show('A senha deve ter ao menos 3 caracteres.', 'warning');
      return;
    }

    this.saving.set(true);
    const request$ =
      modal.id !== null
        ? this.admin.updateSuporte(modal.id, {
            nome,
            sobrenome,
            email,
            ...(senha ? { senha } : {}),
          })
        : this.admin.createSuporte({ nome, sobrenome, email, senha });

    request$.subscribe({
      next: (saved) => {
        this.saving.set(false);
        const wasEdit = modal.id !== null;
        this.closeCrud();
        this.toast.show(wasEdit ? 'Suporte atualizado.' : 'Novo suporte cadastrado.', 'success');
        if (wasEdit && this.auth.user()?.id === saved.id) {
          this.auth.updateStoredProfile({
            nome: saved.nome,
            sobrenome: saved.sobrenome,
            email: saved.email,
          });
        }
        this.loadSuportes();
      },
      error: (error) => {
        this.saving.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível salvar o suporte.'), 'warning');
      },
    });
  }

  protected deleteSuporte(record: SuporteResponse): void {
    if (this.suportes().length <= 1) {
      this.toast.show('Não é possível excluir o único suporte cadastrado.', 'warning');
      return;
    }
    this.openConfirm(
      'Excluir Suporte',
      'Tem certeza que deseja excluir este registro de suporte?',
      () => {
        this.admin.deleteSuporte(record.id).subscribe({
          next: () => {
            this.toast.show('Suporte excluído.', 'info');
            if (this.auth.user()?.id === record.id) {
              this.auth.logout();
              this.router.navigate(['/']);
              return;
            }
            this.loadSuportes();
          },
          error: (error) => {
            this.toast.show(extractApiErrorMessage(error, 'Não foi possível excluir o suporte.'), 'warning');
          },
        });
      }
    );
  }

  // ---------------------------------------------------------------------------
  // CRUD Área
  // ---------------------------------------------------------------------------
  protected openAreaForm(record?: AreaResponse): void {
    this.form.area = record
      ? { nome: record.nome, descricao: record.descricao }
      : { nome: '', descricao: '' };
    this.crudModal.set({
      kind: 'area',
      id: record?.id ?? null,
      title: record ? 'Editar Área' : 'Nova Área',
    });
  }

  protected saveArea(): void {
    if (this.saving()) return;
    const modal = this.crudModal();
    if (!modal || modal.kind !== 'area') return;

    const nome = this.form.area.nome.trim();
    const descricao = this.form.area.descricao.trim();
    if (!nome || !descricao) {
      this.toast.show('Preencha nome e descrição da área.', 'warning');
      return;
    }

    const payload: AreaRequest = { nome, descricao };
    this.saving.set(true);
    const request$ =
      modal.id !== null ? this.admin.updateArea(modal.id, payload) : this.admin.createArea(payload);

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        const wasEdit = modal.id !== null;
        this.closeCrud();
        this.toast.show(wasEdit ? 'Área atualizada.' : 'Nova área cadastrada.', 'success');
        this.loadAreas();
      },
      error: (error) => {
        this.saving.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível salvar a área.'), 'warning');
      },
    });
  }

  protected deleteArea(area: AreaResponse): void {
    this.openConfirm(
      'Excluir Área',
      'Tem certeza que deseja excluir esta área? Áreas com níveis ou tecnologias vinculadas não podem ser excluídas.',
      () => {
        this.admin.deleteArea(area.id).subscribe({
          next: () => {
            this.toast.show('Área excluída.', 'info');
            this.loadAreas();
          },
          error: (error) => {
            this.toast.show(extractApiErrorMessage(error, 'Não foi possível excluir a área.'), 'warning');
          },
        });
      }
    );
  }

  // ---------------------------------------------------------------------------
  // CRUD Níveis da Área
  // ---------------------------------------------------------------------------
  protected openLevelsModal(area: AreaResponse): void {
    this.admin.listNiveis(area.id).subscribe({
      next: (niveis) => this.levelsModal.set({ area, niveis: this.sortNiveis(niveis) }),
      error: (error) => {
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível carregar os níveis.'), 'warning');
      },
    });
  }

  protected openNivelForm(area: AreaResponse, nivel?: NivelAreaResponse): void {
    const list = this.levelsModal()?.area.id === area.id ? this.levelsModal()?.niveis ?? [] : [];
    const nextNumero = nivel ? nivel.numero : Math.max(0, ...list.map((item) => item.numero)) + 1;
    this.form.nivel = {
      numero: nextNumero,
      nome: nivel?.nome ?? '',
      dica: nivel?.dica ?? '',
    };
    this.crudModal.set({
      kind: 'nivel',
      id: nivel?.id ?? null,
      title: nivel ? 'Editar Nível' : 'Adicionar Nível',
      areaId: area.id,
      areaNome: area.nome,
    });
  }

  protected saveNivel(): void {
    if (this.saving()) return;
    const modal = this.crudModal();
    if (!modal || modal.kind !== 'nivel' || modal.areaId === undefined) return;

    const numero = Number(this.form.nivel.numero);
    const nome = this.form.nivel.nome.trim();
    const dica = this.form.nivel.dica.trim();

    if (!Number.isInteger(numero) || numero < 1) {
      this.toast.show('Informe um número válido para o nível.', 'warning');
      return;
    }
    if (!nome) {
      this.toast.show('Informe o nome do nível.', 'warning');
      return;
    }

    const areaId = modal.areaId;
    const payload: NivelAreaRequest = { nome, dica: dica ? dica : null, numero };
    this.saving.set(true);
    const request$ =
      modal.id !== null
        ? this.admin.updateNivel(areaId, modal.id, payload)
        : this.admin.createNivel(areaId, payload);

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        const wasEdit = modal.id !== null;
        this.closeCrud();
        this.toast.show(wasEdit ? 'Nível atualizado.' : 'Nível adicionado à área.', 'success');
        this.refreshLevelsAndCounts(areaId);
      },
      error: (error) => {
        this.saving.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível salvar o nível.'), 'warning');
      },
    });
  }

  protected deleteNivel(area: AreaResponse, nivel: NivelAreaResponse): void {
    this.openConfirm(
      'Remover Nível',
      'Tem certeza que deseja remover este nível da área? Níveis vinculados a tecnologias não podem ser removidos.',
      () => {
        this.admin.deleteNivel(area.id, nivel.id).subscribe({
          next: () => {
            this.toast.show('Nível removido.', 'info');
            this.refreshLevelsAndCounts(area.id);
          },
          error: (error) => {
            this.toast.show(extractApiErrorMessage(error, 'Não foi possível remover o nível.'), 'warning');
          },
        });
      }
    );
  }

  private refreshLevelsAndCounts(areaId: number): void {
    const current = this.levelsModal();
    const area = current?.area.id === areaId ? current.area : this.areas().find((item) => item.id === areaId);

    if (area && current?.area.id === areaId) {
      this.admin.listNiveis(areaId).subscribe({
        next: (niveis) => {
          if (this.levelsModal()?.area.id === areaId) {
            this.levelsModal.set({ area, niveis: this.sortNiveis(niveis) });
          }
        },
        error: (error) => {
          this.toast.show(extractApiErrorMessage(error, 'Não foi possível atualizar os níveis.'), 'warning');
        },
      });
    }
    this.loadAreas();
  }

  // ---------------------------------------------------------------------------
  // CRUD Vínculos TecnologiaArea
  // ---------------------------------------------------------------------------
  protected openTechsModal(area: AreaResponse): void {
    forkJoin({
      niveis: this.admin.listNiveis(area.id),
      links: this.admin.listTecnologiaArea(area.id),
      tecnologias: this.admin.listTecnologias(),
    }).subscribe({
      next: ({ niveis, links, tecnologias }) => {
        this.tecnologias.set(tecnologias);
        this.techsModal.set({
          area,
          niveis: this.sortNiveis(niveis),
          links: this.sortLinks(links),
        });
      },
      error: (error) => {
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível carregar as tecnologias da área.'), 'warning');
      },
    });
  }

  protected openLinkForm(area: AreaResponse, link?: TecnologiaAreaResponse): void {
    const modal = this.techsModal();
    const niveis = modal?.area.id === area.id ? modal.niveis : [];
    if (niveis.length === 0) {
      this.toast.show('Cadastre ao menos um nível antes de vincular tecnologias.', 'warning');
      return;
    }

    const techs = this.tecnologias();
    this.form.link = {
      tecnologiaId: link?.tecnologiaId ?? techs[0]?.id ?? 0,
      nivelId: link?.nivelId ?? niveis[0].id,
    };
    this.crudModal.set({
      kind: 'link',
      id: link?.id ?? null,
      title: link ? 'Editar Vínculo' : 'Incluir Tecnologia na Área',
      areaId: area.id,
      areaNome: area.nome,
    });
  }

  protected saveLink(): void {
    if (this.saving()) return;
    const modal = this.crudModal();
    if (!modal || modal.kind !== 'link' || modal.areaId === undefined) return;

    const tecnologiaId = Number(this.form.link.tecnologiaId);
    const nivelId = Number(this.form.link.nivelId);
    if (!tecnologiaId || !nivelId) {
      this.toast.show('Selecione uma tecnologia e um nível.', 'warning');
      return;
    }

    const areaId = modal.areaId;
    this.saving.set(true);
    const request$ =
      modal.id !== null
        ? this.admin.updateTecnologiaArea(modal.id, { tecnologiaId, nivelId })
        : this.admin.createTecnologiaArea(areaId, { tecnologiaId, nivelId });

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        const wasEdit = modal.id !== null;
        this.closeCrud();
        this.toast.show(wasEdit ? 'Vínculo atualizado.' : 'Tecnologia vinculada à área.', 'success');
        const area =
          this.areas().find((item) => item.id === areaId) ??
          (this.techsModal()?.area.id === areaId ? this.techsModal()?.area : undefined);
        if (area) this.reloadTechsModalLinks(area);
        this.loadAreas();
      },
      error: (error) => {
        this.saving.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível salvar o vínculo.'), 'warning');
      },
    });
  }

  protected deleteLink(area: AreaResponse, link: TecnologiaAreaResponse): void {
    this.openConfirm('Remover Vínculo', 'Deseja remover esta tecnologia desta área?', () => {
      this.admin.deleteTecnologiaArea(link.id).subscribe({
        next: () => {
          this.toast.show('Vínculo removido.', 'info');
          this.reloadTechsModalLinks(area);
          this.loadAreas();
        },
        error: (error) => {
          this.toast.show(extractApiErrorMessage(error, 'Não foi possível remover o vínculo.'), 'warning');
        },
      });
    });
  }

  private reloadTechsModalLinks(area: AreaResponse): void {
    this.admin.listTecnologiaArea(area.id).subscribe({
      next: (links) => {
        if (this.techsModal()?.area.id === area.id) {
          this.techsModal.update((current) =>
            current ? { ...current, links: this.sortLinks(links) } : current
          );
        }
      },
      error: (error) => {
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível atualizar os vínculos.'), 'warning');
      },
    });
  }

  // ---------------------------------------------------------------------------
  // CRUD Tecnologia
  // ---------------------------------------------------------------------------
  protected openTecnologiaForm(record?: TecnologiaResponse): void {
    this.form.tecnologia = record
      ? { nome: record.nome, descricao: record.descricao }
      : { nome: '', descricao: '' };
    this.crudModal.set({
      kind: 'tecnologia',
      id: record?.id ?? null,
      title: record ? 'Editar Tecnologia' : 'Nova Tecnologia',
    });
  }

  protected saveTecnologia(): void {
    if (this.saving()) return;
    const modal = this.crudModal();
    if (!modal || modal.kind !== 'tecnologia') return;

    const nome = this.form.tecnologia.nome.trim();
    const descricao = this.form.tecnologia.descricao.trim();
    if (!nome || !descricao) {
      this.toast.show('Preencha nome e descrição da tecnologia.', 'warning');
      return;
    }

    const payload: TecnologiaRequest = { nome, descricao };
    this.saving.set(true);
    const request$ =
      modal.id !== null
        ? this.admin.updateTecnologia(modal.id, payload)
        : this.admin.createTecnologia(payload);

    request$.subscribe({
      next: () => {
        this.saving.set(false);
        const wasEdit = modal.id !== null;
        this.closeCrud();
        this.toast.show(wasEdit ? 'Tecnologia atualizada.' : 'Nova tecnologia cadastrada.', 'success');
        this.loadTecnologias();
      },
      error: (error) => {
        this.saving.set(false);
        this.toast.show(extractApiErrorMessage(error, 'Não foi possível salvar a tecnologia.'), 'warning');
      },
    });
  }

  protected deleteTecnologia(record: TecnologiaResponse): void {
    this.openConfirm(
      'Excluir Tecnologia',
      'Tem certeza que deseja excluir esta tecnologia? Tecnologias vinculadas a áreas ou ao progresso de usuários não podem ser excluídas.',
      () => {
        this.admin.deleteTecnologia(record.id).subscribe({
          next: () => {
            this.toast.show('Tecnologia excluída.', 'info');
            this.loadTecnologias();
          },
          error: (error) => {
            this.toast.show(
              extractApiErrorMessage(error, 'Não foi possível excluir a tecnologia.'),
              'warning'
            );
          },
        });
      }
    );
  }

  // ---------------------------------------------------------------------------
  // Helpers
  // ---------------------------------------------------------------------------
  private isValidEmail(email: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  private sortNiveis(niveis: NivelAreaResponse[]): NivelAreaResponse[] {
    return [...niveis].sort((a, b) => a.numero - b.numero);
  }

  private sortLinks(links: TecnologiaAreaResponse[]): TecnologiaAreaResponse[] {
    return [...links].sort((a, b) => {
      if (a.nivelNumero !== b.nivelNumero) return a.nivelNumero - b.nivelNumero;
      return a.tecnologiaNome.localeCompare(b.tecnologiaNome, 'pt-BR');
    });
  }
}
