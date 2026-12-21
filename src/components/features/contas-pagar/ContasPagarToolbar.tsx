import { cn } from "@/lib/utils";
import { FILTER_CONTROL_CLASSNAME } from "@/components/filters/filterStyles";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/native-select";
import { TableSearchInput } from "@/components/ui/TableSearchInput";
import { Empresa } from "@/types/database";
import { meses } from "@/utils/formatters/constants";
import { Plus } from "lucide-react";

interface ContasPagarToolbarProps {
  busca: string;
  onBuscaChange: (busca: string) => void;
  mes: number;
  onMesChange: (mes: number) => void;
  ano: number;
  onAnoChange: (ano: number) => void;
  empresaId: number | null;
  onEmpresaChange: (id: number | null) => void;
  tipoFiltro: "TODOS" | "DESPESA" | "CONVENIO" | "COLABORADOR";
  onTipoChange: (tipo: "TODOS" | "DESPESA" | "CONVENIO" | "COLABORADOR") => void;
  empresas: Empresa[];
  onNovaDespesa: () => void;
  canEdit?: boolean;
  onRefresh: () => void;
  isFetching?: boolean;
}

export function ContasPagarToolbar({
  busca,
  onBuscaChange,
  mes,
  onMesChange,
  ano,
  onAnoChange,
  empresaId,
  onEmpresaChange,
  tipoFiltro,
  onTipoChange,
  empresas,
  onNovaDespesa,
  canEdit = true,
}: ContasPagarToolbarProps) {
  const anoAtual = new Date().getFullYear();

  return (
    <div className="flex flex-wrap items-center justify-between gap-2.5">
      <div className="flex flex-wrap items-center gap-2 flex-1 min-w-0">
        <TableSearchInput
          value={busca}
          onChange={onBuscaChange}
          placeholder="Buscar por descrição, fornecedor ou categoria..."
          className="w-full sm:w-52 lg:w-60 xl:w-64"
        />

        <NativeSelect
          value={String(mes)}
          onChange={(e) => onMesChange(Number(e.target.value))}
          className={cn(FILTER_CONTROL_CLASSNAME, "w-[120px]")}
        >
          {meses.map((m, i) => (
            <option key={i + 1} value={String(i + 1)}>
              {m}
            </option>
          ))}
        </NativeSelect>

        <NativeSelect
          value={String(ano)}
          onChange={(e) => onAnoChange(Number(e.target.value))}
          className={cn(FILTER_CONTROL_CLASSNAME, "w-[84px]")}
        >
          {[anoAtual - 1, anoAtual, anoAtual + 1].map((a) => (
            <option key={a} value={String(a)}>
              {a}
            </option>
          ))}
        </NativeSelect>

        <NativeSelect
          value={empresaId ? String(empresaId) : "todas"}
          onChange={(e) => onEmpresaChange(e.target.value === "todas" ? null : Number(e.target.value))}
          className={cn(FILTER_CONTROL_CLASSNAME, "w-[165px]")}
        >
          <option value="todas">Todas as Empresas</option>
          {empresas.map((emp) => (
            <option key={emp.id} value={String(emp.id)}>
              {emp.nome_fantasia || emp.razao_social}
            </option>
          ))}
        </NativeSelect>

        <NativeSelect
          value={tipoFiltro}
          onChange={(e) =>
            onTipoChange(e.target.value as "TODOS" | "DESPESA" | "CONVENIO" | "COLABORADOR")
          }
          className={cn(FILTER_CONTROL_CLASSNAME, "w-[145px]")}
        >
          <option value="TODOS">Todos os Tipos</option>
          <option value="DESPESA">Apenas Despesas</option>
          <option value="CONVENIO">Apenas Convênios</option>
          <option value="COLABORADOR">Apenas Colaboradores</option>
        </NativeSelect>
      </div>

      {canEdit && (
        <Button
          onClick={onNovaDespesa}
          className="h-11 rounded-[18px] bg-primary text-primary-foreground hover:bg-primary/90 font-semibold px-4 gap-2 shadow-xs text-xs shrink-0 cursor-pointer select-none"
        >
          <Plus className="h-4 w-4" />
          <span>Nova Despesa</span>
        </Button>
      )}
    </div>
  );
}
