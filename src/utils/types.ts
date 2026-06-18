export type Departamento =
  | "Tecnologia"
  | "Recursos Humanos"
  | "Financeiro"
  | "Comercial"
  | "Operações"
  | "Jurídico"
  | "Marketing";

export type EstadoCivil = "Solteiro" | "Casado" | "Divorciado" | "Viúvo";

export type Genero = "Masculino" | "Feminino";

export type TipoContrato = "Efectivo" | "Prazo Certo" | "Prestação de Serviços";

export interface Funcionario {
  id: string;
  nome: string;
  apelido: string;
  bi: string;
  email: string;
  telefone: string;
  genero: Genero;
  dataNascimento: string;
  estadoCivil: EstadoCivil;
  departamento: Departamento;
  cargo: string;
  salario: number;
  tipoContrato: TipoContrato;
  dataAdmissao: string;
  activo: boolean;
  foto?: string;
}

export type FuncionarioFormData = Omit<Funcionario, "id">;
