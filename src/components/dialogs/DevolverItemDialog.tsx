import { BaseDialog } from "@/components/ui/BaseDialog";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useDevolverItem, useDevolverTodosItens } from "@/hooks/api/useItensEquipamentos";
import { useDevolverItemForm } from "@/hooks/form/useDevolverItemForm";
import { DevolverItemFormData } from "@/schemas/itensEquipamentosSchema";
import { safeCloseDialog } from "@/utils/dialogUtils";
import { toLocalDateString } from "@/utils/formatters/date";
import { Loader2, RotateCcw } from "lucide-react";

export interface DevolverItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  titulo: string;
  subtitulo: string;
  dataMinima: string;
  alocacaoId?: number;
  colaboradorId?: string;
}

export function DevolverItemDialog({
  open,
  onOpenChange,
  titulo,
  subtitulo,
  dataMinima,
  alocacaoId,
  colaboradorId,
}: DevolverItemDialogProps) {
  const { form } = useDevolverItemForm({ open, dataMinima });
  const devolverItemMutation = useDevolverItem();
  const devolverTodosMutation = useDevolverTodosItens();
  const isPending = devolverItemMutation.isPending || devolverTodosMutation.isPending;

  const fechar = () => {
    if (isPending) return;
    safeCloseDialog(() => onOpenChange(false));
  };

  const onSubmit = async (values: DevolverItemFormData) => {
    const data = { ...values, observacao_devolucao: values.observacao_devolucao || null };

    if (alocacaoId) {
      await devolverItemMutation.mutateAsync({ alocacaoId, data });
    } else if (colaboradorId) {
      await devolverTodosMutation.mutateAsync({ colaboradorId, data });
    }

    safeCloseDialog(() => onOpenChange(false));
  };

  return (
    <BaseDialog open={open} onOpenChange={fechar} maxWidth="md" lockClose={isPending}>
      <BaseDialog.Header
        icon={<RotateCcw className="h-5 w-5" />}
        title={titulo}
        subtitle={subtitulo}
        onClose={fechar}
      />

      <BaseDialog.Body className="p-6">
        <Form {...form}>
          <form
            id="devolver-item-form"
            onSubmit={form.handleSubmit(onSubmit)}
            noValidate
            className="space-y-5"
          >
            <FormField
              control={form.control}
              name="data_devolucao"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold text-foreground">
                    Data da Devolução <span className="text-destructive">*</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="date"
                      {...field}
                      min={dataMinima}
                      max={toLocalDateString()}
                      disabled={isPending}
                      className="h-11 rounded-[18px] text-sm font-medium bg-background"
                    />
                  </FormControl>
                  <FormMessage className="text-[11px]" />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="observacao_devolucao"
              render={({ field }) => (
                <FormItem className="space-y-1.5">
                  <FormLabel className="text-xs font-semibold text-foreground">
                    Observação
                  </FormLabel>
                  <FormControl>
                    <Textarea
                      {...field}
                      value={field.value || ""}
                      disabled={isPending}
                      placeholder="Estado do item, quem recebeu... (opcional)"
                      className="min-h-[80px] rounded-[16px] bg-background border-border text-xs font-medium resize-none focus-visible:ring-primary/20"
                    />
                  </FormControl>
                  <FormMessage className="text-[11px]" />
                </FormItem>
              )}
            />
          </form>
        </Form>
      </BaseDialog.Body>

      <BaseDialog.Footer>
        <Button type="button" variant="outline" onClick={fechar} disabled={isPending}>
          Cancelar
        </Button>
        <Button type="submit" form="devolver-item-form" disabled={isPending}>
          {isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              <span>Registrando...</span>
            </>
          ) : (
            <span>Registrar Devolução</span>
          )}
        </Button>
      </BaseDialog.Footer>
    </BaseDialog>
  );
}
