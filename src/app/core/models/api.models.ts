export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[];
}

export interface AuthResponse {
  token: string;
  tipo: string;
  id: number;
  nome: string;
  sobrenome: string;
  email: string;
  expiracao: string;
}

export interface LoginRequest {
  email: string;
  senha: string;
}

export interface RegisterUsuarioRequest {
  nome: string;
  sobrenome: string;
  email: string;
  senha: string;
}

export interface SuporteResponse {
  id: number;
  nome: string;
  sobrenome: string;
  email: string;
  tipo: string;
  dataCriacao: string;
}

export interface CreateSuporteRequest {
  nome: string;
  sobrenome: string;
  email: string;
  senha: string;
}

export interface UpdateSuporteRequest {
  nome: string;
  sobrenome: string;
  email: string;
  senha?: string;
}

export interface AreaResponse {
  id: number;
  nome: string;
  descricao: string;
}

export interface AreaRequest {
  nome: string;
  descricao: string;
}

export interface NivelAreaResponse {
  id: number;
  areaId: number;
  numero: number;
  nome: string;
  dica?: string | null;
}

export interface NivelAreaRequest {
  nome: string;
  dica?: string | null;
  numero: number;
}

export interface TecnologiaResponse {
  id: number;
  nome: string;
  descricao: string;
}

export interface TecnologiaRequest {
  nome: string;
  descricao: string;
}

export interface TecnologiaAreaResponse {
  id: number;
  areaId: number;
  nivelId: number;
  nivelNumero: number;
  nivelNome: string;
  tecnologiaId: number;
  tecnologiaNome: string;
  tecnologiaDescricao: string;
}

export interface TecnologiaAreaCreateRequest {
  tecnologiaId: number;
  nivelId: number;
}

export interface TecnologiaAreaUpdateRequest {
  tecnologiaId: number;
  nivelId: number;
}

export interface RoadmapArea {
  areaId: number;
  nome: string;
  descricao: string;
  niveis: RoadmapNivel[];
}

export interface RoadmapNivel {
  id: number;
  numero: number;
  nome: string;
  dica?: string | null;
  tecnologias: RoadmapTecnologia[];
}

export interface RoadmapTecnologia {
  id: number;
  nome: string;
  descricao: string;
}

export interface ProgressoRequest {
  tecnologiaIds: number[];
}
