import { useMemo } from 'react';
import { RegistroPonto, Usuario, ColaboradorCliente } from '@/types/database';

interface UseTimeTrackingBusinessProps {
    records: RegistroPonto[] | undefined;
    collaborators?: Usuario[];
}

export function useTimeTrackingBusiness({ records, collaborators }: UseTimeTrackingBusinessProps) {
    const processedRecords = useMemo(() => {
        return records?.map(record => ({
            ...record,
            usuario: collaborators?.find(c => c.id === record.usuario_id) || record.usuario
        })) || [];
    }, [records, collaborators]);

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
        uniqueShifts,
    };
}

