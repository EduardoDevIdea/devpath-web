export interface GuiaTechDocumentacaoOficial {
  titulo: string;
  url: string;
}

export interface GuiaTechCursoRecurso {
  titulo: string;
  url: string;
  plataforma?: string;
  tipo?: string;
  gratuito?: boolean;
  descricao?: string;
}

export interface GuiaTechInfo {
  tecnologia: string;
  categoria?: string;
  resumo_iniciante: string;
  documentacao_oficial?: GuiaTechDocumentacaoOficial;
  cursos_e_recursos?: GuiaTechCursoRecurso[];
}

export interface GuiaTechErro {
  erro?: string;
  codigo?: string;
}
