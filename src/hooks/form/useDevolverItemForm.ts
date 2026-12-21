import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { criarDevolverItemSchema, DevolverItemFormData } from "@/schemas/itensEquipamentosSchema";
import { toLocalDateString } from "@/utils/formatters/date";

interface UseDevolverItemFormProps {
  open: boolean;
  dataMinima: string;
}

const valoresIniciais = (): DevolverItemFormData => ({
  data_devolucao: toLocalDateString(),
  observacao_devolucao: "",
});

export function useDevolverItemForm({ open, dataMinima }: UseDevolverItemFormProps) {
  const schema = useMemo(() => criarDevolverItemSchema(dataMinima), [dataMinima]);

  const form = useForm<DevolverItemFormData>({
    resolver: zodResolver(schema),
    defaultValues: valoresIniciais(),
  });

  useEffect(() => {
    if (open) form.reset(valoresIniciais());
  }, [open, form]);

  return { form };
}
