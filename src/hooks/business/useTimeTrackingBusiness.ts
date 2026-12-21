import { useMemo } from 'react';
import { getManagementStatus } from '@/utils/ponto';
import { ManagementStatus } from '@/types/enums';
import { RegistroPonto, Usuario, ColaboradorCliente } from '@/types/database';
import { AusenciaManual } from '@/types/ponto-bloqueio';
import { isAusenciaManualDoTurno } from './pontoBloqueioHelper';

interface UseTimeTrackingBusinessProps {
    records: RegistroPonto[] | undefined;
    date: Date;
    collaborators?: Usuario[];
    ausenciasManuais?: AusenciaManual[];
}

export function useTimeTrackingBusiness({ records, date, collaborators, ausenciasManuais = [] }: UseTimeTrackingBusinessProps) {
    // 1. Process records with unified management status and enriched collaborator data
    const processedRecords = useMemo(() => {
        return records?.map(r => {
            const collaborator = collaborators?.find(c => c.id === r.usuario_id);
            
            const colaboradorClienteId = r.colaborador_cliente_id ?? r.colaborador_cliente?.id ?? null;
            const isManuallyAbsent = isAusenciaManualDoTurno(ausenciasManuais, r.usuario_id, colaboradorClienteId) && !r.entrada_hora;
            const status = isManuallyAbsent 
                ? ManagementStatus.ABSENT 
                : getManagementStatus(r, date) as ManagementStatus;

            return {
                ...r,
                // Ensure the full collaborator object (with links) is available for filtering
                usuario: collaborator || r.usuario, 
                mgtStatus: status,
                isManual: isManuallyAbsent
            };
        }) || [];
    }, [records, date, collaborators, ausenciasManuais]);

    // 2. Calculate KPI counts
    const kpiCounts = useMemo(() => {
        const counts: Record<string, number> = { 
            [ManagementStatus.ALL]: processedRecords.length, 
            [ManagementStatus.LATE]: 0, 
            [ManagementStatus.WORKING]: 0, 
            [ManagementStatus.OVERTIME]: 0,
            [ManagementStatus.DONE]: 0, 
            [ManagementStatus.WAITING]: 0, 
            [ManagementStatus.ABSENT]: 0 
        };
        processedRecords.forEach(r => {
            if (counts[r.mgtStatus] !== undefined) {
                counts[r.mgtStatus]++;
            }
        });
        return counts;
    }, [processedRecords]);

    const uniqueShifts = useMemo(() => {
        const shifts = new Set<string>();
        
        processedRecords.forEach(r => {
            const entryShift = r.detalhes_calculo?.entrada?.turno_base;
            const exitShift = r.detalhes_calculo?.saida?.turno_base;
            if (entryShift && exitShift) {
                shifts.add(`${entryShift.substring(0, 5)} - ${exitShift.substring(0, 5)}`);
            }
        });

        collaborators?.forEach(c => {
            c.links?.forEach(link => {
                if (link.horarios && Array.isArray(link.horarios)) {
                    link.horarios.forEach(h => {
                        if (h.hora_inicio && h.hora_fim) {
                            shifts.add(`${h.hora_inicio.substring(0, 5)} - ${h.hora_fim.substring(0, 5)}`);
                        }
                    });
                } else if (link.hora_inicio && link.hora_fim) {
                    shifts.add(`${link.hora_inicio.substring(0, 5)} - ${link.hora_fim.substring(0, 5)}`);
                }
            });
        });

        return Array.from(shifts).sort();
    }, [processedRecords, collaborators]);

    return {
        processedRecords,
        kpiCounts,
        uniqueShifts,
    };
}

