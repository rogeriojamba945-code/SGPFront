import type { Funcionario, FuncionarioFormData } from "./types";

const STORAGE_KEY = "rh_funcionarios";

function gerarId(): string {
  return `func_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

const dadosIniciais: Funcionario[] = [
  {
    id: "func_001",
    nome: "António",
    apelido: "Muanda",
    bi: "003456789LA041",
    email: "antonio.muanda@ispmoxico.ao",
    telefone: "+244 922 111 222",
    genero: "Masculino",
    dataNascimento: "1988-03-15",
    estadoCivil: "Casado",
    departamento: "Tecnologia",
    cargo: "Engenheiro de Software",
    salario: 350000,
    tipoContrato: "Efectivo",
    dataAdmissao: "2020-01-10",
    activo: true,
  },
  {
    id: "func_002",
    nome: "Filomena",
    apelido: "Sachikuenu",
    bi: "005678901LA042",
    email: "filomena.sachi@ispmoxico.ao",
    telefone: "+244 933 444 555",
    genero: "Feminino",
    dataNascimento: "1992-07-22",
    estadoCivil: "Solteiro",
    departamento: "Recursos Humanos",
    cargo: "Técnica de RH",
    salario: 280000,
    tipoContrato: "Efectivo",
    dataAdmissao: "2021-06-01",
    activo: true,
  },
  {
    id: "func_003",
    nome: "Sebastião",
    apelido: "Chimbumba",
    bi: "007890123LA043",
    email: "sebastiao.chim@ispmoxico.ao",
    telefone: "+244 912 777 888",
    genero: "Masculino",
    dataNascimento: "1985-11-05",
    estadoCivil: "Casado",
    departamento: "Financeiro",
    cargo: "Gestor Financeiro",
    salario: 420000,
    tipoContrato: "Efectivo",
    dataAdmissao: "2018-03-15",
    activo: true,
  },
];

export function carregarFuncionarios(): Funcionario[] {
  if (typeof window === "undefined") return dadosIniciais;
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    salvarFuncionarios(dadosIniciais);
    return dadosIniciais;
  }
  return JSON.parse(raw) as Funcionario[];
}

function salvarFuncionarios(lista: Funcionario[]): void {
  if (typeof window !== "undefined") {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
  }
}

export function criarFuncionario(dados: FuncionarioFormData): Funcionario {
  const lista = carregarFuncionarios();
  const novo: Funcionario = { id: gerarId(), ...dados };
  lista.push(novo);
  salvarFuncionarios(lista);
  return novo;
}

export function actualizarFuncionario(
  id: string,
  dados: Partial<FuncionarioFormData>,
): Funcionario | null {
  const lista = carregarFuncionarios();
  const idx = lista.findIndex((f) => f.id === id);
  if (idx === -1) return null;
  lista[idx] = { ...lista[idx], ...dados };
  salvarFuncionarios(lista);
  return lista[idx];
}

export function eliminarFuncionario(id: string): boolean {
  const lista = carregarFuncionarios();
  const nova = lista.filter((f) => f.id !== id);
  if (nova.length === lista.length) return false;
  salvarFuncionarios(nova);
  return true;
}

export function buscarFuncionarioPorId(id: string): Funcionario | null {
  return carregarFuncionarios().find((f) => f.id === id) ?? null;
}
