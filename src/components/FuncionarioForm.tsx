"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Select } from "@/components/ui/Select";
import type {
  Departamento,
  EstadoCivil,
  Funcionario,
  FuncionarioFormData,
  Genero,
  TipoContrato,
} from "@/utils/types";

interface FuncionarioFormProps {
  inicial?: Partial<Funcionario>;
  onSubmit: (dados: FuncionarioFormData) => void;
  onCancelar: () => void;
  carregando?: boolean;
  modo: "criar" | "editar";
}

const departamentos: Departamento[] = [
  "Tecnologia",
  "Recursos Humanos",
  "Financeiro",
  "Comercial",
  "Operações",
  "Jurídico",
  "Marketing",
];

const estadosCivis: EstadoCivil[] = ["Solteiro", "Casado", "Divorciado", "Viúvo"];
const generos: Genero[] = ["Masculino", "Feminino"];
const tiposContrato: TipoContrato[] = ["Efectivo", "Prazo Certo", "Prestação de Serviços"];

type Erros = Partial<Record<keyof FuncionarioFormData, string>>;

export function FuncionarioForm({
  inicial = {},
  onSubmit,
  onCancelar,
  carregando,
  modo,
}: FuncionarioFormProps) {
  const [form, setForm] = useState<Partial<FuncionarioFormData>>({
    nome: inicial.nome ?? "",
    apelido: inicial.apelido ?? "",
    bi: inicial.bi ?? "",
    email: inicial.email ?? "",
    telefone: inicial.telefone ?? "",
    genero: inicial.genero ?? "Masculino",
    dataNascimento: inicial.dataNascimento ?? "",
    estadoCivil: inicial.estadoCivil ?? "Solteiro",
    departamento: inicial.departamento ?? "Tecnologia",
    cargo: inicial.cargo ?? "",
    salario: inicial.salario ?? 0,
    tipoContrato: inicial.tipoContrato ?? "Efectivo",
    dataAdmissao: inicial.dataAdmissao ?? new Date().toISOString().split("T")[0],
    activo: inicial.activo ?? true,
  });

  const [erros, setErros] = useState<Erros>({});

  function set(campo: keyof FuncionarioFormData, valor: string | number | boolean) {
    setForm((prev) => ({ ...prev, [campo]: valor }));
    setErros((prev) => ({ ...prev, [campo]: undefined }));
  }

  function validar(): boolean {
    const novosErros: Erros = {};
    if (!form.nome?.trim()) novosErros.nome = "Nome obrigatório";
    if (!form.apelido?.trim()) novosErros.apelido = "Apelido obrigatório";
    if (!form.bi?.trim()) novosErros.bi = "BI obrigatório";
    if (!form.email?.trim()) novosErros.email = "Email obrigatório";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      novosErros.email = "Email inválido";
    if (!form.cargo?.trim()) novosErros.cargo = "Cargo obrigatório";
    if (!form.salario || form.salario <= 0) novosErros.salario = "Salário deve ser positivo";
    if (!form.dataNascimento) novosErros.dataNascimento = "Data de nascimento obrigatória";
    if (!form.dataAdmissao) novosErros.dataAdmissao = "Data de admissão obrigatória";
    setErros(novosErros);
    return Object.keys(novosErros).length === 0;
  }

  function handleSubmit() {
    if (!validar()) return;
    onSubmit(form as FuncionarioFormData);
  }

  return (
    <div className="space-y-6">
      {/* Dados Pessoais */}
      <section>
        <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3 pb-1 border-b border-blue-100">
          Dados Pessoais
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Nome"
            value={form.nome ?? ""}
            onChange={(e) => set("nome", e.target.value)}
            error={erros.nome}
            placeholder="Ex: António"
          />
          <Input
            label="Apelido"
            value={form.apelido ?? ""}
            onChange={(e) => set("apelido", e.target.value)}
            error={erros.apelido}
            placeholder="Ex: Muanda"
          />
          <Input
            label="Bilhete de Identidade"
            value={form.bi ?? ""}
            onChange={(e) => set("bi", e.target.value)}
            error={erros.bi}
            placeholder="Ex: 003456789LA041"
          />
          <Select
            label="Género"
            value={form.genero ?? ""}
            onChange={(e) => set("genero", e.target.value as Genero)}
            options={generos.map((g) => ({ value: g, label: g }))}
          />
          <Input
            label="Data de Nascimento"
            type="date"
            value={form.dataNascimento ?? ""}
            onChange={(e) => set("dataNascimento", e.target.value)}
            error={erros.dataNascimento}
          />
          <Select
            label="Estado Civil"
            value={form.estadoCivil ?? ""}
            onChange={(e) => set("estadoCivil", e.target.value as EstadoCivil)}
            options={estadosCivis.map((e) => ({ value: e, label: e }))}
          />
        </div>
      </section>

      {/* Contactos */}
      <section>
        <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3 pb-1 border-b border-blue-100">
          Contactos
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Input
            label="Email"
            type="email"
            value={form.email ?? ""}
            onChange={(e) => set("email", e.target.value)}
            error={erros.email}
            placeholder="nome@empresa.ao"
          />
          <Input
            label="Telefone"
            type="tel"
            value={form.telefone ?? ""}
            onChange={(e) => set("telefone", e.target.value)}
            placeholder="+244 9XX XXX XXX"
          />
        </div>
      </section>

      {/* Dados Profissionais */}
      <section>
        <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3 pb-1 border-b border-blue-100">
          Dados Profissionais
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Select
            label="Departamento"
            value={form.departamento ?? ""}
            onChange={(e) => set("departamento", e.target.value as Departamento)}
            options={departamentos.map((d) => ({ value: d, label: d }))}
          />
          <Input
            label="Cargo"
            value={form.cargo ?? ""}
            onChange={(e) => set("cargo", e.target.value)}
            error={erros.cargo}
            placeholder="Ex: Engenheiro de Software"
          />
          <Input
            label="Salário (Kz)"
            type="number"
            value={form.salario ?? ""}
            onChange={(e) => set("salario", Number(e.target.value))}
            error={erros.salario}
            placeholder="Ex: 300000"
            min={0}
          />
          <Select
            label="Tipo de Contrato"
            value={form.tipoContrato ?? ""}
            onChange={(e) => set("tipoContrato", e.target.value as TipoContrato)}
            options={tiposContrato.map((t) => ({ value: t, label: t }))}
          />
          <Input
            label="Data de Admissão"
            type="date"
            value={form.dataAdmissao ?? ""}
            onChange={(e) => set("dataAdmissao", e.target.value)}
            error={erros.dataAdmissao}
          />
          <div className="flex flex-col gap-1">
            <label className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
              Estado
            </label>
            <label className="flex items-center gap-3 px-3 py-2.5 border border-slate-200 rounded-lg cursor-pointer hover:border-slate-300 transition-colors">
              <input
                type="checkbox"
                checked={form.activo ?? true}
                onChange={(e) => set("activo", e.target.checked)}
                className="w-4 h-4 accent-blue-600"
              />
              <span className="text-sm text-slate-700">Funcionário activo</span>
            </label>
          </div>
        </div>
      </section>

      {/* Acções */}
      <div className="flex gap-3 pt-2 justify-end">
        <button
          onClick={onCancelar}
          disabled={carregando}
          className="px-5 py-2.5 text-sm rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 transition-colors"
        >
          Cancelar
        </button>
        <button
          onClick={handleSubmit}
          disabled={carregando}
          className="px-6 py-2.5 text-sm rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors font-semibold disabled:opacity-60 flex items-center gap-2"
        >
          {carregando ? (
            <>
              <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              A guardar...
            </>
          ) : modo === "criar" ? (
            "Criar Funcionário"
          ) : (
            "Guardar Alterações"
          )}
        </button>
      </div>
    </div>
  );
}
