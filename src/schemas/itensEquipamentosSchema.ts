import { messages } from "@/constants/messages";
import { toLocalDateString } from "@/utils/formatters/date";
import { z } from "zod";

const dataNaoFuturaSchema = z
  .string()
  .min(1, messages.itemEquipamento.validacao.dataObrigatoria)
  .refine((data) => data <= toLocalDateString(), messages.itemEquipamento.validacao.dataFutura);

export const categoriaItemSchema = z.object({
  nome: z.string().min(2, "O nome da categoria deve ter pelo menos 2 caracteres"),
});

export const itemEquipamentoSchema = z.object({
  nome: z.string().min(2, "O nome do item deve ter pelo menos 2 caracteres"),
  categoria_id: z.coerce
    .number({ required_error: "A categoria é obrigatória", invalid_type_error: "A categoria é obrigatória" })
    .positive("A categoria é obrigatória"),
  ativo: z.boolean().optional().default(true),
});

export const associarItemSchema = z.object({
  colaborador_id: z.string({
    required_error: "Selecione um colaborador válido",
  }).uuid("Selecione um colaborador válido"),
  itens_ids: z.array(z.number().int()).min(1, "Selecione ao menos um item para alocar"),
  data_alocacao: dataNaoFuturaSchema,
  observacao: z.string().optional().nullable(),
});

export const criarDevolverItemSchema = (dataMinima: string) =>
  z.object({
    data_devolucao: dataNaoFuturaSchema.refine(
      (data) => data >= dataMinima,
      messages.itemEquipamento.validacao.devolucaoAntesDaAlocacao
    ),
    observacao_devolucao: z.string().optional().nullable(),
  });

export type AssociarItemFormData = z.infer<typeof associarItemSchema>;
export type DevolverItemFormData = z.infer<ReturnType<typeof criarDevolverItemSchema>>;
