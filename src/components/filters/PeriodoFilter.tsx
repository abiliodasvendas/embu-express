import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import {
  detectPeriodoPreset,
  formatPeriodoLabel,
  getPeriodoFromPreset,
  isPeriodoValido,
  Periodo,
  PERIODO_PRESET_LABELS,
  shiftPeriodo,
  toPeriodoDate,
  toPeriodoString,
} from "@/hooks/business/periodoHelper";
import { cn } from "@/lib/utils";
import { PeriodoPreset } from "@/types/enums";
import { ptBR } from "date-fns/locale";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { useId, useState } from "react";
import { DateRange } from "react-day-picker";

interface PeriodoFilterProps {
  value: Periodo;
  onChange: (periodo: Periodo) => void;
  disabled?: boolean;
  className?: string;
}

const navButtonClassName =
  "h-8 w-8 shrink-0 text-muted-foreground hover:text-foreground hover:bg-muted/70 rounded-[12px] transition-colors cursor-pointer";

const dateInputClassName =
  "h-10 rounded-[18px] bg-card border-border shadow-xs text-xs sm:text-sm font-normal focus:bg-white focus:border-primary";

export function PeriodoFilter({ value, onChange, disabled, className }: PeriodoFilterProps) {
  const inputId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [rascunho, setRascunho] = useState<Partial<Periodo>>(value);
  const presetAtivo = detectPeriodoPreset(value);

  const handleOpenChange = (open: boolean) => {
    if (open) setRascunho(value);
    setIsOpen(open);
  };

  const handlePreset = (preset: PeriodoPreset) => {
    onChange(getPeriodoFromPreset(preset));
    setIsOpen(false);
  };

  const handleCalendarSelect = (range: DateRange | undefined) => {
    setRascunho({
      inicio: range?.from ? toPeriodoString(range.from) : undefined,
      fim: range?.to ? toPeriodoString(range.to) : undefined,
    });
  };

  const handleAplicar = () => {
    if (!isPeriodoValido(rascunho)) return;
    onChange(rascunho);
    setIsOpen(false);
  };

  const rascunhoRange: DateRange | undefined = rascunho.inicio
    ? {
        from: toPeriodoDate(rascunho.inicio),
        to: rascunho.fim ? toPeriodoDate(rascunho.fim) : undefined,
      }
    : undefined;

  const isFimAntesDoInicio = !!rascunho.inicio && !!rascunho.fim && rascunho.fim < rascunho.inicio;

  return (
    <div
      className={cn(
        "flex items-center justify-between gap-1 bg-card px-1.5 h-11 rounded-[18px] shadow-xs border border-border w-full",
        className
      )}
    >
      <Button
        type="button"
        variant="ghost"
        size="icon"
        disabled={disabled}
        onClick={() => onChange(shiftPeriodo(value, -1))}
        className={navButtonClassName}
        aria-label="Período anterior"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <Popover open={isOpen} onOpenChange={handleOpenChange}>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            disabled={disabled}
            className="flex-1 min-w-0 flex items-center justify-center gap-2 h-8 px-2 font-normal text-xs sm:text-sm text-foreground hover:bg-transparent data-[state=open]:bg-transparent rounded-[12px] transition-colors cursor-pointer"
          >
            <CalendarDays className="h-4 w-4 shrink-0 opacity-50" />
            <span className="truncate">{formatPeriodoLabel(value)}</span>
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          collisionPadding={12}
          className="w-auto max-w-[calc(100vw-2rem)] max-h-[min(var(--radix-popover-content-available-height),calc(100dvh-2rem))] overflow-y-auto p-0 z-[10002] rounded-[18px] border border-border shadow-md"
        >
          <div className="flex flex-col sm:flex-row">
            <div className="grid grid-cols-2 sm:flex sm:flex-col gap-1 p-2 border-b sm:border-b-0 sm:border-r border-border sm:w-40">
              {Object.values(PeriodoPreset).map((preset) => (
                <Button
                  key={preset}
                  type="button"
                  variant="ghost"
                  onClick={() => handlePreset(preset)}
                  className={cn(
                    "h-8 justify-start px-3 rounded-[12px] text-xs font-medium",
                    presetAtivo === preset
                      ? "bg-primary/10 text-primary hover:bg-primary/15 hover:text-primary"
                      : "text-foreground hover:bg-muted/70"
                  )}
                >
                  {PERIODO_PRESET_LABELS[preset]}
                </Button>
              ))}
            </div>

            <div className="p-2 space-y-3">
              <Calendar
                mode="range"
                selected={rascunhoRange}
                onSelect={handleCalendarSelect}
                defaultMonth={rascunhoRange?.from}
                locale={ptBR}
                initialFocus
              />

              <div className="grid grid-cols-2 gap-2 px-1">
                <div className="space-y-1">
                  <Label htmlFor={`${inputId}-inicio`} className="text-xs font-medium text-muted-foreground ml-1">Início</Label>
                  <Input
                    id={`${inputId}-inicio`}
                    type="date"
                    value={rascunho.inicio ?? ""}
                    onChange={(e) => setRascunho((prev) => ({ ...prev, inicio: e.target.value || undefined }))}
                    className={dateInputClassName}
                  />
                </div>
                <div className="space-y-1">
                  <Label htmlFor={`${inputId}-fim`} className="text-xs font-medium text-muted-foreground ml-1">Fim</Label>
                  <Input
                    id={`${inputId}-fim`}
                    type="date"
                    value={rascunho.fim ?? ""}
                    onChange={(e) => setRascunho((prev) => ({ ...prev, fim: e.target.value || undefined }))}
                    className={cn(dateInputClassName, isFimAntesDoInicio && "border-destructive")}
                  />
                </div>
              </div>

              {isFimAntesDoInicio && (
                <p className="text-xs text-destructive px-1">A data final não pode ser anterior à inicial.</p>
              )}

              <div className="flex justify-end gap-2 px-1 pb-1">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsOpen(false)}
                  className="h-9 rounded-[18px] px-4 text-xs font-medium"
                >
                  Cancelar
                </Button>
                <Button
                  type="button"
                  onClick={handleAplicar}
                  disabled={!isPeriodoValido(rascunho)}
                  className="h-9 rounded-[18px] px-4 text-xs font-medium"
                >
                  Aplicar
                </Button>
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>

      <Button
        type="button"
        variant="ghost"
        size="icon"
        disabled={disabled}
        onClick={() => onChange(shiftPeriodo(value, 1))}
        className={navButtonClassName}
        aria-label="Próximo período"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
