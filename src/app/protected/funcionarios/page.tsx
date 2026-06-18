"use client";

import { useCallback, useEffect, useState } from "react";
import { FuncionarioForm } from "@/components/FuncionarioForm";
import { ModalConfirmar } from "@/components/ui/ModalConfirmar";
import { Toast, type ToastTipo } from "@/components/ui/Toast";
import {
  actualizarFuncionario,
  carregarFuncionarios,
  criarFuncionario,
  eliminarFuncionario,
} from "@/utils/funcionarios-store";
import type { Funcionario, FuncionarioFormData } from "@/utils/types";

type Painel = "lista" | "criar" | "editar" | "detalhe";

const coresDept: Record<string, string> = {
  Tecnologia: "bg-violet-100 text-violet-700",
  "Recursos Humanos": "bg-pink-100 text-pink-700",
  Financeiro: "bg-amber-100 text-amber-700",
  Comercial: "bg-emerald-100 text-emerald-700",
  Operações: "bg-sky-100 text-sky-700",
  Jurídico: "bg-orange-100 text-orange-700",
  Marketing: "bg-rose-100 text-rose-700",
};

function inicialNome(func: Funcionario) {
  return `${func.nome[0]}${func.apelido[0]}`.toUpperCase();
}

function formatarMoeda(val: number) {
  return new Intl.NumberFormat("pt-AO", {
    style: "currency",
    currency: "AOA",
    maximumFractionDigits: 0,
  }).format(val);
}

export default function FuncionariosPage() {
  const [painel, setPainel] = useState<Painel>("lista");
  const [lista, setLista] = useState<Funcionario[]>([]);
  const [seleccionado, setSeleccionado] = useState<Funcionario | null>(null);
  const [busca, setBusca] = useState("");
  const [filtroDept, setFiltroDept] = useState("");
  const [modalEliminar, setModalEliminar] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [toast, setToast] = useState({ visivel: false, mensagem: "", tipo: "sucesso" as ToastTipo });

  const recarregar = useCallback(() => {
    setLista(carregarFuncionarios());
  }, []);

  useEffect(() => {
    recarregar();
  }, [recarregar]);

  function mostrarToast(mensagem: string, tipo: ToastTipo = "sucesso") {
    setToast({ visivel: true, mensagem, tipo });
  }

  function fecharToast() {
    setToast((t) => ({ ...t, visivel: false }));
  }

  const listaFiltrada = lista.filter((f) => {
    const termo = busca.toLowerCase();
    const matchBusca =
      !termo ||
      f.nome.toLowerCase().includes(termo) ||
      f.apelido.toLowerCase().includes(termo) ||
      f.cargo.toLowerCase().includes(termo) ||
      f.bi.toLowerCase().includes(termo) ||
      f.email.toLowerCase().includes(termo);
    const matchDept = !filtroDept || f.departamento === filtroDept;
    return matchBusca && matchDept;
  });

  const departamentos = [...new Set(lista.map((f) => f.departamento))].sort();
  const activos = lista.filter((f) => f.activo).length;

  function abrirEditar(func: Funcionario) {
    setSeleccionado(func);
    setPainel("editar");
  }

  function abrirDetalhe(func: Funcionario) {
    setSeleccionado(func);
    setPainel("detalhe");
  }

  function confirmarEliminar(func: Funcionario) {
    setSeleccionado(func);
    setModalEliminar(true);
  }

  async function handleEliminar() {
    if (!seleccionado) return;
    setCarregando(true);
    await new Promise((r) => setTimeout(r, 600));
    eliminarFuncionario(seleccionado.id);
    recarregar();
    setModalEliminar(false);
    setSeleccionado(null);
    setCarregando(false);
    mostrarToast(`${seleccionado.nome} ${seleccionado.apelido} foi eliminado.`, "info");
  }

  async function handleCriar(dados: FuncionarioFormData) {
    setCarregando(true);
    await new Promise((r) => setTimeout(r, 600));
    criarFuncionario(dados);
    recarregar();
    setPainel("lista");
    setCarregando(false);
    mostrarToast(`Funcionário ${dados.nome} ${dados.apelido} criado com sucesso.`);
  }

  async function handleActualizar(dados: FuncionarioFormData) {
    if (!seleccionado) return;
    setCarregando(true);
    await new Promise((r) => setTimeout(r, 600));
    actualizarFuncionario(seleccionado.id, dados);
    recarregar();
    setPainel("lista");
    setSeleccionado(null);
    setCarregando(false);
    mostrarToast(`Dados de ${dados.nome} ${dados.apelido} actualizados.`);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 sticky top-0 z-20 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <div>
              <h1 className="font-bold text-slate-800 text-base leading-tight">Gestão de Pessoal</h1>
              <p className="text-xs text-slate-400">ISPMOXICO · Luena-Moxico</p>
            </div>
          </div>
          {painel === "lista" && (
            <button
              onClick={() => setPainel("criar")}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-semibold rounded-lg hover:bg-blue-700 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Novo Funcionário
            </button>
          )}
          {painel !== "lista" && (
            <button
              onClick={() => { setPainel("lista"); setSeleccionado(null); }}
              className="flex items-center gap-2 px-4 py-2 text-sm text-slate-600 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Voltar
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">

        {/* LISTA */}
        {painel === "lista" && (
          <div className="space-y-5">
            {/* Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                { label: "Total", valor: lista.length, cor: "text-blue-600", bg: "bg-blue-50" },
                { label: "Activos", valor: activos, cor: "text-green-600", bg: "bg-green-50" },
                { label: "Inactivos", valor: lista.length - activos, cor: "text-slate-500", bg: "bg-slate-100" },
                { label: "Departamentos", valor: departamentos.length, cor: "text-violet-600", bg: "bg-violet-50" },
              ].map((s) => (
                <div key={s.label} className={`${s.bg} rounded-xl p-4`}>
                  <p className="text-xs text-slate-500 font-medium">{s.label}</p>
                  <p className={`text-2xl font-bold ${s.cor} mt-0.5`}>{s.valor}</p>
                </div>
              ))}
            </div>

            {/* Filtros */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <input
                  type="text"
                  placeholder="Pesquisar por nome, cargo, BI ou email..."
                  value={busca}
                  onChange={(e) => setBusca(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white"
                />
              </div>
              <select
                value={filtroDept}
                onChange={(e) => setFiltroDept(e.target.value)}
                className="px-3 py-2.5 text-sm border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 bg-white text-slate-700"
              >
                <option value="">Todos os departamentos</option>
                {departamentos.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            {/* Tabela */}
            {listaFiltrada.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <svg className="w-12 h-12 mx-auto mb-3 opacity-40" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <p className="font-medium">Nenhum funcionário encontrado</p>
                <p className="text-sm mt-1">Tente ajustar os filtros ou adicione um novo funcionário.</p>
              </div>
            ) : (
              <div className="bg-white rounded-xl border border-slate-100 overflow-hidden shadow-sm">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-slate-100 bg-slate-50">
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Funcionário</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden md:table-cell">Cargo</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden sm:table-cell">Departamento</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider hidden lg:table-cell">Salário</th>
                        <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Estado</th>
                        <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Acções</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50">
                      {listaFiltrada.map((func) => (
                        <tr key={func.id} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
                                {inicialNome(func)}
                              </div>
                              <div>
                                <p className="font-semibold text-slate-800">{func.nome} {func.apelido}</p>
                                <p className="text-xs text-slate-400">{func.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-slate-600 hidden md:table-cell">{func.cargo}</td>
                          <td className="px-4 py-3 hidden sm:table-cell">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${coresDept[func.departamento] ?? "bg-slate-100 text-slate-600"}`}>
                              {func.departamento}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-slate-600 font-medium hidden lg:table-cell">
                            {formatarMoeda(func.salario)}
                          </td>
                          <td className="px-4 py-3">
                            <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${func.activo ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                              {func.activo ? "Activo" : "Inactivo"}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1 justify-end">
                              <button
                                onClick={() => abrirDetalhe(func)}
                                title="Ver detalhe"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-colors"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0zm-6.364 6.364A9 9 0 1118.364 5.636 9 9 0 018.636 18.364z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => abrirEditar(func)}
                                title="Editar"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-amber-600 hover:bg-amber-50 transition-colors"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                              </button>
                              <button
                                onClick={() => confirmarEliminar(func)}
                                title="Eliminar"
                                className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                              >
                                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="px-4 py-3 border-t border-slate-100 text-xs text-slate-400">
                  {listaFiltrada.length} de {lista.length} funcionário{lista.length !== 1 ? "s" : ""}
                </div>
              </div>
            )}
          </div>
        )}

        {/* CRIAR */}
        {painel === "criar" && (
          <div className="max-w-3xl mx-auto">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-800">Novo Funcionário</h2>
              <p className="text-sm text-slate-400 mt-0.5">Preencha os dados para registar um novo funcionário.</p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
              <FuncionarioForm
                modo="criar"
                onSubmit={handleCriar}
                onCancelar={() => setPainel("lista")}
                carregando={carregando}
              />
            </div>
          </div>
        )}

        {/* EDITAR */}
        {painel === "editar" && seleccionado && (
          <div className="max-w-3xl mx-auto">
            <div className="mb-5">
              <h2 className="text-xl font-bold text-slate-800">Editar Funcionário</h2>
              <p className="text-sm text-slate-400 mt-0.5">
                A editar: <strong className="text-slate-600">{seleccionado.nome} {seleccionado.apelido}</strong>
              </p>
            </div>
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6">
              <FuncionarioForm
                modo="editar"
                inicial={seleccionado}
                onSubmit={handleActualizar}
                onCancelar={() => { setPainel("lista"); setSeleccionado(null); }}
                carregando={carregando}
              />
            </div>
          </div>
        )}

        {/* DETALHE */}
        {painel === "detalhe" && seleccionado && (
          <div className="max-w-2xl mx-auto space-y-4">
            {/* Perfil */}
            <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-6 flex flex-col sm:flex-row items-center sm:items-start gap-5">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-violet-600 flex items-center justify-center text-white font-bold text-2xl flex-shrink-0">
                {inicialNome(seleccionado)}
              </div>
              <div className="text-center sm:text-left flex-1">
                <h2 className="text-xl font-bold text-slate-800">{seleccionado.nome} {seleccionado.apelido}</h2>
                <p className="text-slate-500 mt-0.5">{seleccionado.cargo}</p>
                <div className="flex flex-wrap gap-2 mt-2 justify-center sm:justify-start">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${coresDept[seleccionado.departamento] ?? "bg-slate-100 text-slate-600"}`}>
                    {seleccionado.departamento}
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${seleccionado.activo ? "bg-green-100 text-green-700" : "bg-slate-100 text-slate-500"}`}>
                    {seleccionado.activo ? "Activo" : "Inactivo"}
                  </span>
                </div>
              </div>
              <button
                onClick={() => abrirEditar(seleccionado)}
                className="flex items-center gap-2 px-4 py-2 text-sm border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Editar
              </button>
            </div>

            {/* Dados */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard titulo="Dados Pessoais" items={[
                { label: "BI", valor: seleccionado.bi },
                { label: "Género", valor: seleccionado.genero },
                { label: "Nascimento", valor: new Date(seleccionado.dataNascimento).toLocaleDateString("pt-AO") },
                { label: "Estado Civil", valor: seleccionado.estadoCivil },
              ]} />
              <InfoCard titulo="Contactos" items={[
                { label: "Email", valor: seleccionado.email },
                { label: "Telefone", valor: seleccionado.telefone || "—" },
              ]} />
              <InfoCard titulo="Dados Profissionais" items={[
                { label: "Contrato", valor: seleccionado.tipoContrato },
                { label: "Admissão", valor: new Date(seleccionado.dataAdmissao).toLocaleDateString("pt-AO") },
                { label: "Salário", valor: formatarMoeda(seleccionado.salario) },
              ]} />
            </div>

            <button
              onClick={() => confirmarEliminar(seleccionado)}
              className="w-full py-2.5 text-sm text-red-600 border border-red-200 rounded-lg hover:bg-red-50 transition-colors font-medium"
            >
              Eliminar este funcionário
            </button>
          </div>
        )}
      </main>

      {/* Modal Eliminar */}
      <ModalConfirmar
        aberto={modalEliminar}
        titulo="Eliminar Funcionário"
        mensagem={`Tem a certeza que deseja eliminar ${seleccionado?.nome} ${seleccionado?.apelido}? Esta acção é irreversível.`}
        onConfirmar={handleEliminar}
        onCancelar={() => setModalEliminar(false)}
        carregando={carregando}
      />

      <Toast
        mensagem={toast.mensagem}
        tipo={toast.tipo}
        visivel={toast.visivel}
        onFechar={fecharToast}
      />
    </div>
  );
}

function InfoCard({ titulo, items }: { titulo: string; items: { label: string; valor: string }[] }) {
  return (
    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-4">
      <h3 className="text-xs font-bold text-blue-600 uppercase tracking-widest mb-3">{titulo}</h3>
      <div className="space-y-2">
        {items.map((item) => (
          <div key={item.label} className="flex justify-between text-sm">
            <span className="text-slate-400">{item.label}</span>
            <span className="font-medium text-slate-700 text-right">{item.valor}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
