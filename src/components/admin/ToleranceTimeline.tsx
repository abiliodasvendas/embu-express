import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Banner } from "@/components/ui/Banner";
import { Clock, Info } from "lucide-react";
import { useMemo } from "react";

interface ToleranceTimelineProps {
    draftValues: Record<string, string>;
}

export function ToleranceTimeline({ draftValues }: ToleranceTimelineProps) {
    const amarelo = parseInt(draftValues.tolerancia_amarelo_min || "0", 10);
    const heExcessiva = parseInt(draftValues.limite_he_excessiva_min || "0", 10);

    const renderEntrada = (isVertical: boolean) => {
        const totalMinutes = 90; // 08:30 to 10:00
        const baseOffset = 30; // 09:00 is 30 mins from 08:30

        const getPerc = (min: number) => Math.min(Math.max((min / totalMinutes) * 100, 0), 100);

        const earlyEnd = baseOffset;
        const yellowEnd = baseOffset + amarelo;

        const dim = (val: number) => isVertical ? { height: `${val}%` } : { width: `${val}%` };
        const minDim = (val: string) => isVertical ? { minHeight: val } : { minWidth: val };

        return (
            <div className={`flex ${isVertical ? 'flex-row' : 'flex-col space-y-2'}`}>
                {/* Headers */}
                <div className={`font-medium text-slate-500 ${isVertical ? 'flex flex-col justify-between items-end mr-4 text-xs py-2 h-72' : 'flex justify-between text-sm mb-1'}`}>
                    <span>08:30</span>
                    <span className="text-slate-900 font-bold">09:00 (Entrada)</span>
                    <span>10:00+</span>
                </div>
                
                {/* Bar */}
                <div className={`relative rounded-xl overflow-hidden bg-slate-100 flex shadow-inner ${isVertical ? 'w-16 h-72 flex-col' : 'h-10 w-full flex-row'}`}>
                    <div 
                        className={`bg-sky-400 border-sky-500 flex items-center justify-center text-xs font-bold text-white px-1 transition-all duration-300 ${isVertical ? 'border-b text-center' : 'border-r truncate'}`}
                        style={{ ...dim(getPerc(earlyEnd)) }}
                        title="Entrada Antecipada"
                    >
                        {getPerc(earlyEnd) > 15 && 'Antecipada'}
                    </div>

                    <div 
                        className={`bg-amber-400 border-amber-500 flex items-center justify-center text-xs font-bold text-amber-900 px-1 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)] transition-all duration-300 ${isVertical ? 'border-b w-full text-center' : 'border-r w-0 truncate'}`}
                        style={{ ...dim(getPerc(yellowEnd - earlyEnd)), ...(amarelo > 0 ? minDim('1.5rem') : dim(0)) }}
                        title={`Fora do Previsto (${amarelo}m)`}
                    >
                        {getPerc(yellowEnd - earlyEnd) > 5 && 'Amarelo'}
                    </div>

                    <div 
                        className={`bg-rose-500 flex-1 flex items-center justify-center text-xs font-bold text-white px-1 shadow-[inset_0_2px_4px_rgba(255,255,255,0.2)] transition-all duration-300 ${isVertical ? 'text-center' : 'truncate'}`}
                        title="Fora do Previsto (Crítico)"
                    >
                        Fora do Previsto (Crítico)
                    </div>
                </div>

                {/* Footers for vertical are on the right as a legend */}
                {isVertical ? (
                    <div className="flex flex-col justify-center ml-4 gap-4 text-xs text-slate-600 font-medium">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-sky-400 shadow-sm border border-sky-500 shrink-0"></div>
                            <span>Antecipada</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-sm border border-emerald-500 shrink-0"></div>
                            <span>Dentro do Previsto (Exato)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-amber-400 shadow-sm border border-amber-500 shrink-0"></div>
                            <span>Fora do Previsto: 01 a {amarelo.toString().padStart(2, '0')}m</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-rose-500 shadow-sm border border-rose-600 shrink-0"></div>
                            <span>Crítico: &gt; {amarelo.toString().padStart(2, '0')}m</span>
                        </div>
                    </div>
                ) : (
                    <div className="flex text-[11px] text-slate-500 justify-between px-1 mt-1">
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-sky-400"></div>
                            <span>Antecipada</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                            <span>Dentro do Previsto</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                            <span>Fora do Previsto</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                            <span>Crítico</span>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const renderSaida = (isVertical: boolean) => {
        const totalMinutes = Math.max(210, 60 + heExcessiva + 30); 
        const baseOffset = 60; // 18:00 is 60 mins from 17:00

        const getPerc = (min: number) => Math.min(Math.max((min / totalMinutes) * 100, 0), 100);

        const earlyEnd = baseOffset;
        const extraHoursEnd = baseOffset + heExcessiva;

        const dim = (val: number) => isVertical ? { height: `${val}%` } : { width: `${val}%` };
        const minDim = (val: string) => isVertical ? { minHeight: val } : { minWidth: val };

        return (
            <div className={`flex ${isVertical ? 'flex-row' : 'flex-col space-y-2'}`}>
                {/* Headers */}
                <div className={`font-medium text-slate-500 ${isVertical ? 'flex flex-col justify-between items-end mr-4 text-xs py-2 h-72' : 'flex justify-between text-sm mb-1'}`}>
                    <span>17:00</span>
                    <span className={`text-slate-900 font-bold ${isVertical ? '' : 'ml-12'}`}>18:00 (Saída)</span>
                    <span>20:30+</span>
                </div>
                
                {/* Bar */}
                <div className={`relative rounded-xl overflow-hidden bg-slate-100 flex shadow-inner ${isVertical ? 'w-16 h-72 flex-col' : 'h-10 w-full flex-row'}`}>
                    <div 
                        className={`bg-orange-400 border-orange-500 flex items-center justify-center text-xs font-bold text-white px-1 transition-all duration-300 ${isVertical ? 'border-b text-center' : 'border-r truncate'}`}
                        style={{ ...dim(getPerc(earlyEnd)) }}
                        title="Saída Antecipada"
                    >
                        {getPerc(earlyEnd) > 15 && 'Antecipada'}
                    </div>

                    <div 
                        className={`bg-sky-400 border-sky-500 flex items-center justify-center text-xs font-bold text-white px-1 shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)] transition-all duration-300 ${isVertical ? 'border-b w-full text-center' : 'border-r w-0 truncate'}`}
                        style={{ ...dim(getPerc(Math.max(0, extraHoursEnd - earlyEnd))), ...(heExcessiva > 0 ? minDim('2rem') : dim(0)) }}
                        title={`Tempo Adicional (Até ${heExcessiva}m)`}
                    >
                        {getPerc(extraHoursEnd - earlyEnd) > 10 && 'Tempo Adicional'}
                    </div>

                    <div 
                        className={`bg-indigo-800 flex-1 flex items-center justify-center text-xs font-bold text-white px-1 shadow-[inset_0_2px_4px_rgba(255,255,255,0.2)] transition-all duration-300 ${isVertical ? 'text-center' : 'truncate'}`}
                        title="Tempo Adicional Excessivo / Alerta de Fadiga"
                    >
                        Tempo Adicional Excessivo
                    </div>
                </div>
                
                {/* Footers */}
                {isVertical ? (
                    <div className="flex flex-col justify-center ml-4 gap-4 text-xs text-slate-600 font-medium">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-orange-400 shadow-sm border border-orange-500 shrink-0"></div>
                            <span>Antecipada</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-emerald-400 shadow-sm border border-emerald-500 shrink-0"></div>
                            <span>Dentro do Previsto (Exato)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-sky-400 shadow-sm border border-sky-500 shrink-0"></div>
                            <span>Tempo Adicional</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-indigo-800 shadow-sm border border-indigo-900 shrink-0"></div>
                            <span>Excessivo: &gt; {heExcessiva}m</span>
                        </div>
                    </div>
                ) : (
                    <div className="flex text-[11px] text-slate-500 justify-between px-1 mt-1">
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                            <span>Antecipada</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-emerald-400"></div>
                            <span>Dentro do Previsto</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-sky-400"></div>
                            <span>Tempo Adicional</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <div className="w-2 h-2 rounded-full bg-indigo-800"></div>
                            <span>Excessivo</span>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <Card className="rounded-3xl border-border bg-card shadow-xs overflow-hidden col-span-1 md:col-span-2 mb-6">
            <CardHeader className="pb-4">
                <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-[14px] bg-muted/70 text-foreground border border-border flex items-center justify-center">
                        <Clock className="h-5 w-5" />
                    </div>
                    <CardTitle className="text-xl font-bold text-foreground">Visualização de Tolerâncias</CardTitle>
                </div>
                <CardDescription className="text-muted-foreground text-xs leading-relaxed">
                    Simulação dinâmica baseada nos valores que você configurou. Use um início previsto às <strong className="text-foreground">09:00</strong> e saída às <strong className="text-foreground">18:00</strong> como exemplo prático.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="p-5 bg-surface-alt/40 rounded-2xl border border-border space-y-4">
                    <h3 className="text-sm font-bold text-foreground mb-2 md:hidden">Entrada</h3>
                    <div className="hidden md:block">{renderEntrada(false)}</div>
                    <div className="md:hidden flex justify-center">{renderEntrada(true)}</div>
                </div>

                <div className="p-5 bg-surface-alt/40 rounded-2xl border border-border space-y-4">
                    <h3 className="text-sm font-bold text-foreground mb-2 md:hidden">Saída</h3>
                    <div className="hidden md:block">{renderSaida(false)}</div>
                    <div className="md:hidden flex justify-center">{renderSaida(true)}</div>
                </div>

                <Banner
                    variant="info"
                    description="As barras acima são interativas. Ao alterar os valores nos campos acima, as faixas de cores se ajustarão em tempo real para refletir sua configuração antes mesmo de salvar."
                />
            </CardContent>
        </Card>
    );
}
