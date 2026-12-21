import { ReactNode, useEffect, useState } from 'react';
import { LayoutContext, OpenConfirmationDialogProps, OpenConfirmarAdiantamentoDialogProps, OpenConfirmarPagamentoSalarioDialogProps, OpenExtratoContaBancariaDialogProps, OpenCollaboratorFormProps, OpenClientFormProps, OpenEmpresaFormProps, OpenPerfilFormProps, OpenMileageDialogProps, OpenCollaboratorTurnProps, OpenTimeRecordDetailsProps, OpenTimeRecordProps, OpenSuccessRegistrationProps, OpenOccurrenceFormProps, OpenFeriadoFormProps, OpenEndTurnProps, OpenOccurrenceDetailsProps, OpenPasswordGuardProps, OpenAlocarEquipamentoProps, OpenItemEquipamentoFormProps, OpenCategoriasProps, OpenAlocadosPorItemProps, OpenDevolverItemProps, OpenCreateTicketProps, OpenTicketDetailsProps, OpenLeadDetailsProps, OpenLeadMotivoProps, OpenConvenioFormProps, OpenFaturaFormProps, OpenLiquidarFaturaDialogProps, OpenAcertoIntercompanyProps, OpenAlocacaoTemporariaProps, OpenContasBancariasProps, OpenDespesaFormProps, OpenDespesaDeleteProps, OpenLiquidarDespesaDialogProps, OpenMovimentacaoAvulsaFormProps, OpenCategoriasFinanceirasDialogProps, OpenUnidadeFormProps, OpenLancamentoConvenioFormProps, OpenGerenciarBloqueioConvenioProps, OpenLiquidarFaturaConvenioProps } from './LayoutContext';
import { useDialogClose } from "@/hooks/ui/useDialogClose";
import { ClientFormDialog } from "@/components/dialogs/ClientFormDialog";
import { CollaboratorFormDialog } from "@/components/dialogs/CollaboratorFormDialog";
import { CollaboratorTurnDialog } from "@/components/dialogs/CollaboratorTurnDialog";
import ConfirmationDialog from "@/components/dialogs/ConfirmationDialog";
import ConfirmarAdiantamentoDialog from "@/components/dialogs/ConfirmarAdiantamentoDialog";
import ConfirmarPagamentoSalarioDialog from "@/components/dialogs/ConfirmarPagamentoSalarioDialog";
import ExtratoContaBancariaDialog from "@/components/dialogs/ExtratoContaBancariaDialog";
import { TimeRecordDialog } from "@/components/dialogs/TimeRecordDialog";
import { EmpresaFormDialog } from "@/components/dialogs/EmpresaFormDialog";
import { FeriadoFormDialog } from "@/components/dialogs/FeriadoFormDialog";
import { MileageDialog } from "@/components/dialogs/MileageDialog";
import { OccurrenceFormDialog } from "@/components/dialogs/OccurrenceFormDialog";
import { OccurrenceTypesDialog } from "@/components/dialogs/OccurrenceTypesDialog";
import { PerfilFormDialog } from "@/components/dialogs/PerfilFormDialog";
import { SuccessRegistrationDialog } from "@/components/dialogs/SuccessRegistrationDialog";
import { TimeRecordDetailsDialog } from "@/components/dialogs/TimeRecordDetailsDialog";
import AlterarSenhaDialog from "@/components/dialogs/AlterarSenhaDialog";
import EditarCadastroDialog from "@/components/dialogs/EditarCadastroDialog";
import { EndTurnDialog } from "@/components/dialogs/EndTurnDialog";
import { OccurrenceDetailsDialog } from "@/components/dialogs/OccurrenceDetailsDialog";
import { PasswordGuardDialog } from "@/components/dialogs/PasswordGuardDialog";
import { LocationTutorialDialog } from "@/components/dialogs/LocationTutorialDialog";
import { AlocarEquipamentoDialog } from "@/components/dialogs/AlocarEquipamentoDialog";
import { ItemEquipamentoFormDialog } from "@/components/dialogs/ItemEquipamentoFormDialog";
import { CategoriasDialog } from "@/components/dialogs/CategoriasDialog";
import { AlocadosPorItemDialog } from "@/components/dialogs/AlocadosPorItemDialog";
import { DevolverItemDialog } from "@/components/dialogs/DevolverItemDialog";
import { CreateTicketDialog } from "@/components/dialogs/CreateTicketDialog";
import { TicketDetailsDialog } from "@/components/dialogs/TicketDetailsDialog";
import { LeadDetailsDialog } from "@/components/dialogs/LeadDetailsDialog";
import { LeadMotivoDialog } from "@/components/dialogs/LeadMotivoDialog";
import { ConvenioFormDialog } from "@/components/dialogs/ConvenioFormDialog";
import { FaturaFormDialog } from "@/components/dialogs/FaturaFormDialog";
import { LiquidarFaturaDialog } from "@/components/dialogs/LiquidarFaturaDialog";
import { AcertoIntercompanyDialog } from "@/components/dialogs/AcertoIntercompanyDialog";
import { AlocacaoTemporariaDialog } from "@/components/dialogs/AlocacaoTemporariaDialog";
import { ContasBancariasDialog } from "@/components/dialogs/ContasBancariasDialog";
import { DespesaFormDialog } from "@/components/dialogs/DespesaFormDialog";
import { DespesaDeleteDialog } from "@/components/dialogs/DespesaDeleteDialog";
import { LiquidarDespesaDialog } from "@/components/dialogs/LiquidarDespesaDialog";
import { MovimentacaoAvulsaFormDialog } from "@/components/dialogs/MovimentacaoAvulsaFormDialog";
import { CategoriasFinanceirasDialog } from "@/components/dialogs/CategoriasFinanceirasDialog";
import { UnidadeFormDialog } from "@/components/dialogs/UnidadeFormDialog";
import { LancamentoForm } from "@/components/features/convenios/public/LancamentoForm";
import { GerenciarBloqueioConvenioDialog } from "@/components/dialogs/GerenciarBloqueioConvenioDialog";
import { LiquidarFaturaConvenioDialog } from "@/components/dialogs/LiquidarFaturaConvenioDialog";

export const LayoutProvider = ({ children }: { children: ReactNode }) => {
  const [pageTitle, setPageTitle] = useState('Carregando...');
  const [pageSubtitle, setPageSubtitle] = useState('Por favor, aguarde.');
  const { closeDialog } = useDialogClose();

  useEffect(() => {
    if (pageTitle && pageTitle !== 'Carregando...') {
      document.title = `${pageTitle} | Embu Express`;
    }
  }, [pageTitle]);

  const [confirmationDialogState, setConfirmationDialogState] = useState<{ open: boolean; props?: OpenConfirmationDialogProps }>({ open: false });
  const [confirmarAdiantamentoDialogState, setConfirmarAdiantamentoDialogState] = useState<{ open: boolean; props?: OpenConfirmarAdiantamentoDialogProps }>({ open: false });
  const [confirmarPagamentoSalarioDialogState, setConfirmarPagamentoSalarioDialogState] = useState<{ open: boolean; props?: OpenConfirmarPagamentoSalarioDialogProps }>({ open: false });
  const [extratoContaBancariaDialogState, setExtratoContaBancariaDialogState] = useState<{ open: boolean; props?: OpenExtratoContaBancariaDialogProps }>({ open: false });
  const [collaboratorFormDialogState, setCollaboratorFormDialogState] = useState<{ open: boolean; props?: OpenCollaboratorFormProps }>({ open: false });
  const [clientFormDialogState, setClientFormDialogState] = useState<{ open: boolean; props?: OpenClientFormProps }>({ open: false });
  const [empresaFormDialogState, setEmpresaFormDialogState] = useState<{ open: boolean; props?: OpenEmpresaFormProps }>({ open: false });
  const [perfilFormDialogState, setPerfilFormDialogState] = useState<{ open: boolean; props?: OpenPerfilFormProps }>({ open: false });
  const [mileageDialogState, setMileageDialogState] = useState<{ open: boolean; props?: OpenMileageDialogProps }>({ open: false });
  const [collaboratorTurnDialogState, setCollaboratorTurnDialogState] = useState<{ open: boolean; props?: OpenCollaboratorTurnProps }>({ open: false });
  const [timeRecordDetailsDialogState, setTimeRecordDetailsDialogState] = useState<{ open: boolean; props?: OpenTimeRecordDetailsProps }>({ open: false });
  const [timeRecordDialogState, setTimeRecordDialogState] = useState<{ open: boolean; props?: OpenTimeRecordProps }>({ open: false });
  const [successRegistrationDialogState, setSuccessRegistrationDialogState] = useState<{ open: boolean; props?: OpenSuccessRegistrationProps }>({ open: false });
  const [occurrenceFormDialogState, setOccurrenceFormDialogState] = useState<{ open: boolean; props?: OpenOccurrenceFormProps }>({ open: false });
  const [occurrenceTypesDialogState, setOccurrenceTypesDialogState] = useState({ open: false });
  const [feriadoFormDialogState, setFeriadoFormDialogState] = useState<{ open: boolean; props?: OpenFeriadoFormProps }>({ open: false });
  const [endTurnDialogState, setEndTurnDialogState] = useState<{ open: boolean; props?: OpenEndTurnProps }>({ open: false });
  const [occurrenceDetailsDialogState, setOccurrenceDetailsDialogState] = useState<{ open: boolean; props?: OpenOccurrenceDetailsProps }>({ open: false });
  const [alterarSenhaDialogState, setAlterarSenhaDialogState] = useState({ open: false });
  const [editarCadastroDialogState, setEditarCadastroDialogState] = useState({ open: false });
  const [passwordGuardDialogState, setPasswordGuardDialogState] = useState<{ open: boolean; props?: OpenPasswordGuardProps }>({ open: false });
  const [locationTutorialDialogState, setLocationTutorialDialogState] = useState({ open: false });
  const [alocarEquipamentoDialogState, setAlocarEquipamentoDialogState] = useState<{ open: boolean; props?: OpenAlocarEquipamentoProps }>({ open: false });
  const [itemEquipamentoFormDialogState, setItemEquipamentoFormDialogState] = useState<{ open: boolean; props?: OpenItemEquipamentoFormProps }>({ open: false });
  const [categoriasDialogState, setCategoriasDialogState] = useState<{ open: boolean; props?: OpenCategoriasProps }>({ open: false });
  const [alocadosPorItemDialogState, setAlocadosPorItemDialogState] = useState<{ open: boolean; props?: OpenAlocadosPorItemProps }>({ open: false });
  const [devolverItemDialogState, setDevolverItemDialogState] = useState<{ open: boolean; props?: OpenDevolverItemProps }>({ open: false });
  const [createTicketDialogState, setCreateTicketDialogState] = useState<{ open: boolean; props?: OpenCreateTicketProps }>({ open: false });
  const [ticketDetailsDialogState, setTicketDetailsDialogState] = useState<{ open: boolean; props?: OpenTicketDetailsProps }>({ open: false });
  const [leadDetailsDialogState, setLeadDetailsDialogState] = useState<{ open: boolean; props?: OpenLeadDetailsProps }>({ open: false });
  const [leadMotivoDialogState, setLeadMotivoDialogState] = useState<{ open: boolean; props?: OpenLeadMotivoProps }>({ open: false });
  const [convenioFormDialogState, setConvenioFormDialogState] = useState<{ open: boolean; props?: OpenConvenioFormProps }>({ open: false });
  const [faturaFormDialogState, setFaturaFormDialogState] = useState<{ open: boolean; props?: OpenFaturaFormProps }>({ open: false });
  const [liquidarFaturaDialogState, setLiquidarFaturaDialogState] = useState<{ open: boolean; props?: OpenLiquidarFaturaDialogProps }>({ open: false });
  const [acertoIntercompanyDialogState, setAcertoIntercompanyDialogState] = useState<{ open: boolean; props?: OpenAcertoIntercompanyProps }>({ open: false });
  const [alocacaoTemporariaDialogState, setAlocacaoTemporariaDialogState] = useState<{ open: boolean; props?: OpenAlocacaoTemporariaProps }>({ open: false });
  const [contasBancariasDialogState, setContasBancariasDialogState] = useState<{ open: boolean; props?: OpenContasBancariasProps }>({ open: false });
  const [despesaFormDialogState, setDespesaFormDialogState] = useState<{ open: boolean; props?: OpenDespesaFormProps }>({ open: false });
  const [despesaDeleteDialogState, setDespesaDeleteDialogState] = useState<{ open: boolean; props?: OpenDespesaDeleteProps }>({ open: false });
  const [liquidarDespesaDialogState, setLiquidarDespesaDialogState] = useState<{ open: boolean; props?: OpenLiquidarDespesaDialogProps }>({ open: false });
  const [movimentacaoAvulsaDialogState, setMovimentacaoAvulsaDialogState] = useState<{ open: boolean; props?: OpenMovimentacaoAvulsaFormProps }>({ open: false });
  const [categoriasFinanceirasDialogState, setCategoriasFinanceirasDialogState] = useState<{ open: boolean; props?: OpenCategoriasFinanceirasDialogProps }>({ open: false });
  const [unidadeFormDialogState, setUnidadeFormDialogState] = useState<{ open: boolean; props?: OpenUnidadeFormProps }>({ open: false });
  const [lancamentoConvenioDialogState, setLancamentoConvenioDialogState] = useState<{ open: boolean; props?: OpenLancamentoConvenioFormProps }>({ open: false });
  const [gerenciarBloqueioConvenioDialogState, setGerenciarBloqueioConvenioDialogState] = useState<{ open: boolean; props?: OpenGerenciarBloqueioConvenioProps }>({ open: false });
  const [liquidarFaturaConvenioDialogState, setLiquidarFaturaConvenioDialogState] = useState<{ open: boolean; props?: OpenLiquidarFaturaConvenioProps }>({ open: false });


  // --- Actions ---
  const openConfirmationDialog = (props: OpenConfirmationDialogProps) => setConfirmationDialogState({ open: true, props });
  const closeConfirmationDialog = () => closeDialog(() => setConfirmationDialogState((prev) => ({ ...prev, open: false })));

  const openConfirmarAdiantamentoDialog = (props: OpenConfirmarAdiantamentoDialogProps) => setConfirmarAdiantamentoDialogState({ open: true, props });
  const closeConfirmarAdiantamentoDialog = () => closeDialog(() => setConfirmarAdiantamentoDialogState((prev) => ({ ...prev, open: false })));

  const openConfirmarPagamentoSalarioDialog = (props: OpenConfirmarPagamentoSalarioDialogProps) => setConfirmarPagamentoSalarioDialogState({ open: true, props });
  const closeConfirmarPagamentoSalarioDialog = () => closeDialog(() => setConfirmarPagamentoSalarioDialogState((prev) => ({ ...prev, open: false })));

  const openExtratoContaBancariaDialog = (props: OpenExtratoContaBancariaDialogProps) => setExtratoContaBancariaDialogState({ open: true, props });
  const closeExtratoContaBancariaDialog = () => closeDialog(() => setExtratoContaBancariaDialogState((prev) => ({ ...prev, open: false })));


  const openCollaboratorFormDialog = (props: OpenCollaboratorFormProps) => setCollaboratorFormDialogState({ open: true, props });
  const closeCollaboratorFormDialog = () => closeDialog(() => setCollaboratorFormDialogState((prev) => ({ ...prev, open: false })));

  const openClientFormDialog = (props: OpenClientFormProps) => setClientFormDialogState({ open: true, props });
  const closeClientFormDialog = () => closeDialog(() => setClientFormDialogState((prev) => ({ ...prev, open: false })));

  const openEmpresaFormDialog = (props: OpenEmpresaFormProps) => setEmpresaFormDialogState({ open: true, props });
  const closeEmpresaFormDialog = () => closeDialog(() => setEmpresaFormDialogState((prev) => ({ ...prev, open: false })));

  const openPerfilFormDialog = (props: OpenPerfilFormProps) => setPerfilFormDialogState({ open: true, props });
  const closePerfilFormDialog = () => closeDialog(() => setPerfilFormDialogState((prev) => ({ ...prev, open: false })));

  const openMileageDialog = (props: OpenMileageDialogProps) => setMileageDialogState({ open: true, props });
  const closeMileageDialog = () => closeDialog(() => setMileageDialogState((prev) => ({ ...prev, open: false })));

  const openCollaboratorTurnDialog = (props: OpenCollaboratorTurnProps) => setCollaboratorTurnDialogState({ open: true, props });
  const closeCollaboratorTurnDialog = () => closeDialog(() => setCollaboratorTurnDialogState((prev) => ({ ...prev, open: false })));

  const openTimeRecordDetailsDialog = (props: OpenTimeRecordDetailsProps) => setTimeRecordDetailsDialogState({ open: true, props });
  const closeTimeRecordDetailsDialog = () => closeDialog(() => setTimeRecordDetailsDialogState((prev) => ({ ...prev, open: false })));

  const openTimeRecordDialog = (props: OpenTimeRecordProps) => setTimeRecordDialogState({ open: true, props });
  const closeTimeRecordDialog = () => closeDialog(() => setTimeRecordDialogState((prev) => ({ ...prev, open: false })));

  const openSuccessRegistrationDialog = (props: OpenSuccessRegistrationProps) => setSuccessRegistrationDialogState({ open: true, props });
  const closeSuccessRegistrationDialog = () => closeDialog(() => setSuccessRegistrationDialogState((prev) => ({ ...prev, open: false })));

  const openOccurrenceFormDialog = (props: OpenOccurrenceFormProps) => setOccurrenceFormDialogState({ open: true, props });
  const closeOccurrenceFormDialog = () => closeDialog(() => setOccurrenceFormDialogState((prev) => ({ ...prev, open: false })));

  const openOccurrenceTypesDialog = () => setOccurrenceTypesDialogState({ open: true });
  const closeOccurrenceTypesDialog = () => closeDialog(() => setOccurrenceTypesDialogState({ open: false }));

  const openFeriadoFormDialog = (props: OpenFeriadoFormProps) => setFeriadoFormDialogState({ open: true, props });
  const closeFeriadoFormDialog = () => closeDialog(() => setFeriadoFormDialogState((prev) => ({ ...prev, open: false })));

  const openEndTurnDialog = (props: OpenEndTurnProps) => setEndTurnDialogState({ open: true, props });
  const closeEndTurnDialog = () => closeDialog(() => setEndTurnDialogState((prev) => ({ ...prev, open: false })));

  const openOccurrenceDetailsDialog = (props: OpenOccurrenceDetailsProps) => setOccurrenceDetailsDialogState({ open: true, props });
  const closeOccurrenceDetailsDialog = () => closeDialog(() => setOccurrenceDetailsDialogState((prev) => ({ ...prev, open: false })));

  const openAlterarSenhaDialog = () => setAlterarSenhaDialogState({ open: true });
  const closeAlterarSenhaDialog = () => closeDialog(() => setAlterarSenhaDialogState({ open: false }));

  const openEditarCadastroDialog = () => setEditarCadastroDialogState({ open: true });
  const closeEditarCadastroDialog = () => closeDialog(() => setEditarCadastroDialogState({ open: false }));

  const openPasswordGuardDialog = (props: OpenPasswordGuardProps) => setPasswordGuardDialogState({ open: true, props });
  const closePasswordGuardDialog = () => closeDialog(() => setPasswordGuardDialogState((prev) => ({ ...prev, open: false })));

  const openLocationTutorialDialog = () => setLocationTutorialDialogState({ open: true });
  const closeLocationTutorialDialog = () => setLocationTutorialDialogState({ open: false });

  const openAlocarEquipamentoDialog = (props: OpenAlocarEquipamentoProps) => setAlocarEquipamentoDialogState({ open: true, props });
  const closeAlocarEquipamentoDialog = () => closeDialog(() => setAlocarEquipamentoDialogState((prev) => ({ ...prev, open: false })));

  const openItemEquipamentoFormDialog = (props: OpenItemEquipamentoFormProps) => setItemEquipamentoFormDialogState({ open: true, props });
  const closeItemEquipamentoFormDialog = () => closeDialog(() => setItemEquipamentoFormDialogState((prev) => ({ ...prev, open: false })));

  const openCategoriasDialog = (props: OpenCategoriasProps) => setCategoriasDialogState({ open: true, props });
  const closeCategoriasDialog = () => closeDialog(() => setCategoriasDialogState((prev) => ({ ...prev, open: false })));

  const openAlocadosPorItemDialog = (props: OpenAlocadosPorItemProps) => setAlocadosPorItemDialogState({ open: true, props });
  const closeAlocadosPorItemDialog = () => closeDialog(() => setAlocadosPorItemDialogState((prev) => ({ ...prev, open: false })));

  const openDevolverItemDialog = (props: OpenDevolverItemProps) => setDevolverItemDialogState({ open: true, props });
  const closeDevolverItemDialog = () => closeDialog(() => setDevolverItemDialogState((prev) => ({ ...prev, open: false })));

  const openCreateTicketDialog = (props: OpenCreateTicketProps) => setCreateTicketDialogState({ open: true, props });
  const closeCreateTicketDialog = () => closeDialog(() => setCreateTicketDialogState((prev) => ({ ...prev, open: false })));

  const openTicketDetailsDialog = (props: OpenTicketDetailsProps) => setTicketDetailsDialogState({ open: true, props });
  const closeTicketDetailsDialog = () => closeDialog(() => setTicketDetailsDialogState((prev) => ({ ...prev, open: false })));

  const openLeadDetailsDialog = (props: OpenLeadDetailsProps) => setLeadDetailsDialogState({ open: true, props });
  const closeLeadDetailsDialog = () => closeDialog(() => setLeadDetailsDialogState((prev) => ({ ...prev, open: false })));

  const openLeadMotivoDialog = (props: OpenLeadMotivoProps) => setLeadMotivoDialogState({ open: true, props });
  const closeLeadMotivoDialog = () => closeDialog(() => setLeadMotivoDialogState((prev) => ({ ...prev, open: false })));

  const openConvenioFormDialog = (props: OpenConvenioFormProps) => setConvenioFormDialogState({ open: true, props });
  const closeConvenioFormDialog = () => closeDialog(() => setConvenioFormDialogState((prev) => ({ ...prev, open: false })));

  const openFaturaFormDialog = (props: OpenFaturaFormProps) => setFaturaFormDialogState({ open: true, props });
  const closeFaturaFormDialog = () => closeDialog(() => setFaturaFormDialogState((prev) => ({ ...prev, open: false })));

  const openLiquidarFaturaDialog = (props: OpenLiquidarFaturaDialogProps) => setLiquidarFaturaDialogState({ open: true, props });
  const closeLiquidarFaturaDialog = () => closeDialog(() => setLiquidarFaturaDialogState((prev) => ({ ...prev, open: false })));

  const openAcertoIntercompanyDialog = (props: OpenAcertoIntercompanyProps) => setAcertoIntercompanyDialogState({ open: true, props });
  const closeAcertoIntercompanyDialog = () => closeDialog(() => setAcertoIntercompanyDialogState((prev) => ({ ...prev, open: false })));

  const openAlocacaoTemporariaDialog = (props: OpenAlocacaoTemporariaProps) => setAlocacaoTemporariaDialogState({ open: true, props });
  const closeAlocacaoTemporariaDialog = () => closeDialog(() => setAlocacaoTemporariaDialogState((prev) => ({ ...prev, open: false })));

  const openContasBancariasDialog = (props?: OpenContasBancariasProps) => setContasBancariasDialogState({ open: true, props });
  const closeContasBancariasDialog = () => closeDialog(() => setContasBancariasDialogState((prev) => ({ ...prev, open: false })));

  const openDespesaFormDialog = (props?: OpenDespesaFormProps) => setDespesaFormDialogState({ open: true, props });
  const closeDespesaFormDialog = () => closeDialog(() => setDespesaFormDialogState((prev) => ({ ...prev, open: false })));

  const openDespesaDeleteDialog = (props: OpenDespesaDeleteProps) => setDespesaDeleteDialogState({ open: true, props });
  const closeDespesaDeleteDialog = () => closeDialog(() => setDespesaDeleteDialogState((prev) => ({ ...prev, open: false })));

  const openLiquidarDespesaDialog = (props: OpenLiquidarDespesaDialogProps) => setLiquidarDespesaDialogState({ open: true, props });
  const closeLiquidarDespesaDialog = () => closeDialog(() => setLiquidarDespesaDialogState((prev) => ({ ...prev, open: false })));

  const openMovimentacaoAvulsaDialog = (props?: OpenMovimentacaoAvulsaFormProps) => setMovimentacaoAvulsaDialogState({ open: true, props });
  const closeMovimentacaoAvulsaDialog = () => closeDialog(() => setMovimentacaoAvulsaDialogState((prev) => ({ ...prev, open: false })));

  const openCategoriasFinanceirasDialog = (props?: OpenCategoriasFinanceirasDialogProps) => setCategoriasFinanceirasDialogState({ open: true, props });
  const closeCategoriasFinanceirasDialog = () => closeDialog(() => setCategoriasFinanceirasDialogState((prev) => ({ ...prev, open: false })));

  const openUnidadeFormDialog = (props: OpenUnidadeFormProps) => setUnidadeFormDialogState({ open: true, props });
  const closeUnidadeFormDialog = () => closeDialog(() => setUnidadeFormDialogState((prev) => ({ ...prev, open: false })));

  const openLancamentoConvenioDialog = (props: OpenLancamentoConvenioFormProps) => setLancamentoConvenioDialogState({ open: true, props });
  const closeLancamentoConvenioDialog = () => closeDialog(() => setLancamentoConvenioDialogState((prev) => ({ ...prev, open: false })));

  const openGerenciarBloqueioConvenioDialog = (props: OpenGerenciarBloqueioConvenioProps) => setGerenciarBloqueioConvenioDialogState({ open: true, props });
  const closeGerenciarBloqueioConvenioDialog = () => closeDialog(() => setGerenciarBloqueioConvenioDialogState((prev) => ({ ...prev, open: false })));

  const openLiquidarFaturaConvenioDialog = (props: OpenLiquidarFaturaConvenioProps) => setLiquidarFaturaConvenioDialogState({ open: true, props });
  const closeLiquidarFaturaConvenioDialog = () => closeDialog(() => setLiquidarFaturaConvenioDialogState((prev) => ({ ...prev, open: false })));


  return (
    <LayoutContext.Provider value={{
      pageTitle, setPageTitle, pageSubtitle, setPageSubtitle,
      openConfirmationDialog, closeConfirmationDialog,
      openConfirmarAdiantamentoDialog, closeConfirmarAdiantamentoDialog,
      openConfirmarPagamentoSalarioDialog, closeConfirmarPagamentoSalarioDialog,
      openExtratoContaBancariaDialog, closeExtratoContaBancariaDialog,
      openCollaboratorFormDialog, closeCollaboratorFormDialog,
      openClientFormDialog, closeClientFormDialog,
      openEmpresaFormDialog, closeEmpresaFormDialog,
      openPerfilFormDialog, closePerfilFormDialog,
      openMileageDialog, closeMileageDialog,
      openCollaboratorTurnDialog, closeCollaboratorTurnDialog,
      openTimeRecordDetailsDialog, closeTimeRecordDetailsDialog,
      openTimeRecordDialog, closeTimeRecordDialog,
      openSuccessRegistrationDialog, closeSuccessRegistrationDialog,
      openOccurrenceFormDialog, closeOccurrenceFormDialog,
      openOccurrenceTypesDialog, closeOccurrenceTypesDialog,
      openFeriadoFormDialog, closeFeriadoFormDialog,
      openEndTurnDialog, closeEndTurnDialog,
      openOccurrenceDetailsDialog, closeOccurrenceDetailsDialog,
      openAlterarSenhaDialog, closeAlterarSenhaDialog,
      openEditarCadastroDialog, closeEditarCadastroDialog,
      openPasswordGuardDialog, closePasswordGuardDialog,
      openLocationTutorialDialog, closeLocationTutorialDialog,
      openAlocarEquipamentoDialog, closeAlocarEquipamentoDialog,
      openItemEquipamentoFormDialog, closeItemEquipamentoFormDialog,
      openCategoriasDialog, closeCategoriasDialog,
      openAlocadosPorItemDialog, closeAlocadosPorItemDialog,
      openDevolverItemDialog, closeDevolverItemDialog,
      openCreateTicketDialog, closeCreateTicketDialog,
      openTicketDetailsDialog, closeTicketDetailsDialog,
      openLeadDetailsDialog, closeLeadDetailsDialog,
      openLeadMotivoDialog, closeLeadMotivoDialog,
      openConvenioFormDialog, closeConvenioFormDialog,
      openFaturaFormDialog, closeFaturaFormDialog,
      openLiquidarFaturaDialog, closeLiquidarFaturaDialog,
      openAcertoIntercompanyDialog, closeAcertoIntercompanyDialog,
      openAlocacaoTemporariaDialog, closeAlocacaoTemporariaDialog,
      openContasBancariasDialog, closeContasBancariasDialog,
      openDespesaFormDialog, closeDespesaFormDialog,
      openDespesaDeleteDialog, closeDespesaDeleteDialog,
      openLiquidarDespesaDialog, closeLiquidarDespesaDialog,
      openMovimentacaoAvulsaDialog, closeMovimentacaoAvulsaDialog,
      openCategoriasFinanceirasDialog, closeCategoriasFinanceirasDialog,
      openUnidadeFormDialog, closeUnidadeFormDialog,
      openLancamentoConvenioDialog, closeLancamentoConvenioDialog,
      openGerenciarBloqueioConvenioDialog, closeGerenciarBloqueioConvenioDialog, openLiquidarFaturaConvenioDialog, closeLiquidarFaturaConvenioDialog,
    }}>
      {children}
      {confirmationDialogState.props && <ConfirmationDialog open={confirmationDialogState.open} onOpenChange={(open) => setConfirmationDialogState((prev) => ({ ...prev, open }))} title={confirmationDialogState.props.title} description={confirmationDialogState.props.description} onConfirm={confirmationDialogState.props.onConfirm} confirmText={confirmationDialogState.props.confirmText} cancelText={confirmationDialogState.props.cancelText} variant={confirmationDialogState.props.variant} isLoading={confirmationDialogState.props.isLoading} />}
      {confirmarAdiantamentoDialogState.props && (
        <ConfirmarAdiantamentoDialog
          open={confirmarAdiantamentoDialogState.open}
          onOpenChange={(open) => setConfirmarAdiantamentoDialogState((prev) => ({ ...prev, open }))}
          valorSugerido={confirmarAdiantamentoDialogState.props.valorSugerido}
          colaboradorNome={confirmarAdiantamentoDialogState.props.colaboradorNome}
          referenciaLabel={confirmarAdiantamentoDialogState.props.referenciaLabel}
          contaBancariaInicialId={confirmarAdiantamentoDialogState.props.contaBancariaInicialId}
          dataPagamentoInicial={confirmarAdiantamentoDialogState.props.dataPagamentoInicial}
          isEditMode={confirmarAdiantamentoDialogState.props.isEditMode}
          onConfirm={confirmarAdiantamentoDialogState.props.onConfirm}
          isLoading={confirmarAdiantamentoDialogState.props.isLoading}
        />
      )}
      {confirmarPagamentoSalarioDialogState.props && (
        <ConfirmarPagamentoSalarioDialog
          open={confirmarPagamentoSalarioDialogState.open}
          onOpenChange={(open) => setConfirmarPagamentoSalarioDialogState((prev) => ({ ...prev, open }))}
          valorLiquido={confirmarPagamentoSalarioDialogState.props.valorLiquido}
          colaboradorNome={confirmarPagamentoSalarioDialogState.props.colaboradorNome}
          referenciaLabel={confirmarPagamentoSalarioDialogState.props.referenciaLabel}
          contaBancariaInicialId={confirmarPagamentoSalarioDialogState.props.contaBancariaInicialId}
          dataPagamentoInicial={confirmarPagamentoSalarioDialogState.props.dataPagamentoInicial}
          isEditMode={confirmarPagamentoSalarioDialogState.props.isEditMode}
          onConfirm={confirmarPagamentoSalarioDialogState.props.onConfirm}
          isLoading={confirmarPagamentoSalarioDialogState.props.isLoading}
        />
      )}
      {extratoContaBancariaDialogState.open && extratoContaBancariaDialogState.props && (
        <ExtratoContaBancariaDialog
          open={true}
          onOpenChange={(open) => !open && closeExtratoContaBancariaDialog()}
          {...extratoContaBancariaDialogState.props}
        />
      )}

      {collaboratorFormDialogState.open && <CollaboratorFormDialog open={true} onOpenChange={(open) => !open && setCollaboratorFormDialogState(prev => ({ ...prev, open: false }))} onSuccess={(data) => { collaboratorFormDialogState.props?.onSuccess?.(data); setCollaboratorFormDialogState(prev => ({ ...prev, open: false })); }} collaboratorToEdit={collaboratorFormDialogState.props?.editingCollaborator} />}
      {clientFormDialogState.open && <ClientFormDialog isOpen={true} onClose={closeClientFormDialog} editingClient={clientFormDialogState.props?.editingClient} onSuccess={() => { clientFormDialogState.props?.onSuccess?.(); closeClientFormDialog(); }} />}
      {empresaFormDialogState.open && <EmpresaFormDialog open={true} onOpenChange={(open) => !open && closeEmpresaFormDialog()} empresaToEdit={empresaFormDialogState.props?.empresaToEdit} />}
      {perfilFormDialogState.open && <PerfilFormDialog open={true} onOpenChange={(open) => !open && closePerfilFormDialog()} perfilToEdit={perfilFormDialogState.props?.perfilToEdit} />}
      {mileageDialogState.open && <MileageDialog open={true} onClose={closeMileageDialog} onConfirm={(km) => { mileageDialogState.props?.onConfirm(km); closeMileageDialog(); }} title={mileageDialogState.props?.title || ""} description={mileageDialogState.props?.description || ""} lastKm={mileageDialogState.props?.lastKm} />}
      {collaboratorTurnDialogState.open && <CollaboratorTurnDialog open={true} onOpenChange={(open) => !open && closeCollaboratorTurnDialog()} collaboratorId={collaboratorTurnDialogState.props?.collaboratorId || ""} turnToEdit={collaboratorTurnDialogState.props?.turnToEdit} onSuccess={() => { collaboratorTurnDialogState.props?.onSuccess?.(); closeCollaboratorTurnDialog(); }} />}
      {timeRecordDetailsDialogState.open && timeRecordDetailsDialogState.props?.record && <TimeRecordDetailsDialog isOpen={true} onClose={closeTimeRecordDetailsDialog} record={timeRecordDetailsDialogState.props.record} onEdit={(record) => { timeRecordDetailsDialogState.props?.onEdit?.(record); }} onDelete={(record) => { timeRecordDetailsDialogState.props?.onDelete?.(record); }} />}
      {timeRecordDialogState.open && <TimeRecordDialog isOpen={true} onClose={closeTimeRecordDialog} record={timeRecordDialogState.props?.record} />}
      {successRegistrationDialogState.open && successRegistrationDialogState.props?.collaborator && <SuccessRegistrationDialog open={true} onOpenChange={(open) => !open && closeSuccessRegistrationDialog()} collaborator={successRegistrationDialogState.props.collaborator} title={successRegistrationDialogState.props.title} description={successRegistrationDialogState.props.description} hideNewCollaboratorButton={successRegistrationDialogState.props.hideNewCollaboratorButton} hideTurnButton={successRegistrationDialogState.props.hideTurnButton} onOpenCollaboratorForm={() => openCollaboratorFormDialog({ mode: "create" })} />}
      {occurrenceFormDialogState.open && <OccurrenceFormDialog open={true} onOpenChange={(open) => !open && closeOccurrenceFormDialog()} collaboratorId={occurrenceFormDialogState.props?.collaboratorId} defaultValues={occurrenceFormDialogState.props?.defaultValues} mode={occurrenceFormDialogState.props?.mode} travarTurnoEData={occurrenceFormDialogState.props?.travarTurnoEData} onSuccess={() => { occurrenceFormDialogState.props?.onSuccess?.(); closeOccurrenceFormDialog(); }} />}
      {occurrenceTypesDialogState.open && <OccurrenceTypesDialog open={true} onOpenChange={(open) => !open && closeOccurrenceTypesDialog()} />}
      {feriadoFormDialogState.open && <FeriadoFormDialog open={true} onOpenChange={(open) => !open && closeFeriadoFormDialog()} feriadoToEdit={feriadoFormDialogState.props?.feriadoToEdit} />}
      {endTurnDialogState.open && endTurnDialogState.props && <EndTurnDialog open={true} onOpenChange={(open) => !open && closeEndTurnDialog()} turnId={endTurnDialogState.props.turnId} collaboratorId={endTurnDialogState.props.collaboratorId} clientName={endTurnDialogState.props.clientName} onSuccess={endTurnDialogState.props.onSuccess} />}
      {occurrenceDetailsDialogState.open && occurrenceDetailsDialogState.props?.occurrence && <OccurrenceDetailsDialog open={true} onOpenChange={(open) => !open && closeOccurrenceDetailsDialog()} occurrence={occurrenceDetailsDialogState.props.occurrence} onDelete={occurrenceDetailsDialogState.props.onDelete} onEdit={occurrenceDetailsDialogState.props.onEdit} />}
      {alterarSenhaDialogState.open && <AlterarSenhaDialog isOpen={true} onClose={closeAlterarSenhaDialog} />}
      {editarCadastroDialogState.open && <EditarCadastroDialog isOpen={true} onClose={closeEditarCadastroDialog} />}
      {passwordGuardDialogState.open && passwordGuardDialogState.props && <PasswordGuardDialog open={true} onSuccess={() => { passwordGuardDialogState.props?.onSuccess?.(); closePasswordGuardDialog(); }} />}
      {locationTutorialDialogState.open && <LocationTutorialDialog isOpen={true} onClose={closeLocationTutorialDialog} />}
      {alocarEquipamentoDialogState.open && <AlocarEquipamentoDialog open={true} onOpenChange={(open) => !open && closeAlocarEquipamentoDialog()} {...alocarEquipamentoDialogState.props} />}
      {itemEquipamentoFormDialogState.open && <ItemEquipamentoFormDialog open={true} onOpenChange={(open) => !open && closeItemEquipamentoFormDialog()} itemToEdit={itemEquipamentoFormDialogState.props?.itemToEdit} />}
      {categoriasDialogState.open && <CategoriasDialog open={true} onOpenChange={(open) => !open && closeCategoriasDialog()} />}
      {alocadosPorItemDialogState.open && alocadosPorItemDialogState.props && <AlocadosPorItemDialog open={true} onOpenChange={(open) => !open && closeAlocadosPorItemDialog()} itemId={alocadosPorItemDialogState.props.itemId} itemName={alocadosPorItemDialogState.props.itemName} />}
      {devolverItemDialogState.open && devolverItemDialogState.props && <DevolverItemDialog open={true} onOpenChange={(open) => !open && closeDevolverItemDialog()} {...devolverItemDialogState.props} />}
      {createTicketDialogState.open && <CreateTicketDialog open={true} onOpenChange={(open) => !open && closeCreateTicketDialog()} ticketToEdit={createTicketDialogState.props?.ticketToEdit} onSuccess={() => { createTicketDialogState.props?.onSuccess?.(); closeCreateTicketDialog(); }} />}
      {ticketDetailsDialogState.open && ticketDetailsDialogState.props?.ticketId && <TicketDetailsDialog open={true} onOpenChange={(open) => !open && closeTicketDetailsDialog()} ticketId={ticketDetailsDialogState.props.ticketId} onSuccess={() => { ticketDetailsDialogState.props?.onSuccess?.(); }} />}
      {leadDetailsDialogState.open && leadDetailsDialogState.props && <LeadDetailsDialog open={true} onOpenChange={(open) => !open && closeLeadDetailsDialog()} tipo={leadDetailsDialogState.props.tipo} leadId={leadDetailsDialogState.props.leadId} />}
      {leadMotivoDialogState.open && leadMotivoDialogState.props && <LeadMotivoDialog open={true} onOpenChange={(open) => !open && closeLeadMotivoDialog()} {...leadMotivoDialogState.props} />}
      {convenioFormDialogState.open && <ConvenioFormDialog open={true} onOpenChange={(open) => !open && closeConvenioFormDialog()} convenioToEdit={convenioFormDialogState.props?.convenioToEdit} />}
      {faturaFormDialogState.open && <FaturaFormDialog open={true} onOpenChange={(open) => !open && closeFaturaFormDialog()} faturaToEdit={faturaFormDialogState.props?.faturaToEdit} onSuccess={faturaFormDialogState.props?.onSuccess} />}
      {liquidarFaturaDialogState.open && liquidarFaturaDialogState.props?.fatura && <LiquidarFaturaDialog open={true} onOpenChange={(open) => !open && closeLiquidarFaturaDialog()} fatura={liquidarFaturaDialogState.props.fatura} onSuccess={liquidarFaturaDialogState.props?.onSuccess} />}
      {acertoIntercompanyDialogState.open && acertoIntercompanyDialogState.props?.transferencia && <AcertoIntercompanyDialog open={true} onOpenChange={(open) => !open && closeAcertoIntercompanyDialog()} transferencia={acertoIntercompanyDialogState.props.transferencia} onSuccess={acertoIntercompanyDialogState.props.onSuccess} />}
      {alocacaoTemporariaDialogState.open && <AlocacaoTemporariaDialog open={true} onOpenChange={(open) => !open && closeAlocacaoTemporariaDialog()} onSuccess={alocacaoTemporariaDialogState.props?.onSuccess} />}
      {contasBancariasDialogState.open && <ContasBancariasDialog open={true} onOpenChange={(open) => !open && closeContasBancariasDialog()} empresaIdInicial={contasBancariasDialogState.props?.empresaIdInicial} />}
      {despesaFormDialogState.open && <DespesaFormDialog open={true} onOpenChange={(open) => !open && closeDespesaFormDialog()} despesaToEdit={despesaFormDialogState.props?.despesaToEdit} onSuccess={despesaFormDialogState.props?.onSuccess} />}
      {despesaDeleteDialogState.open && despesaDeleteDialogState.props && (
        <DespesaDeleteDialog
          open={true}
          onOpenChange={(open) => !open && closeDespesaDeleteDialog()}
          despesa={despesaDeleteDialogState.props.despesa}
          onConfirm={despesaDeleteDialogState.props.onConfirm}
        />
      )}
      {liquidarDespesaDialogState.open && liquidarDespesaDialogState.props?.despesa && (
        <LiquidarDespesaDialog
          open={true}
          onOpenChange={(open) => !open && closeLiquidarDespesaDialog()}
          despesa={liquidarDespesaDialogState.props.despesa}
          onSuccess={liquidarDespesaDialogState.props?.onSuccess}
        />
      )}
      {movimentacaoAvulsaDialogState.open && (
        <MovimentacaoAvulsaFormDialog
          open={true}
          onOpenChange={(open) => !open && closeMovimentacaoAvulsaDialog()}
          movimentacaoToEdit={movimentacaoAvulsaDialogState.props?.movimentacaoToEdit}
          forcedTipo={movimentacaoAvulsaDialogState.props?.forcedTipo}
          initialMode={movimentacaoAvulsaDialogState.props?.initialMode}
          contaBancariaInicialId={movimentacaoAvulsaDialogState.props?.contaBancariaInicialId}
          empresaIdInicial={movimentacaoAvulsaDialogState.props?.empresaIdInicial}
          onSuccess={movimentacaoAvulsaDialogState.props?.onSuccess}
        />
      )}
      {categoriasFinanceirasDialogState.open && (
        <CategoriasFinanceirasDialog
          open={true}
          onOpenChange={(open) => !open && closeCategoriasFinanceirasDialog()}
          escopoInicial={categoriasFinanceirasDialogState.props?.escopoInicial}
          onCategoryCreated={categoriasFinanceirasDialogState.props?.onCategoryCreated}
        />
      )}
      {unidadeFormDialogState.open && unidadeFormDialogState.props && <UnidadeFormDialog isOpen={true} onClose={closeUnidadeFormDialog} clienteId={unidadeFormDialogState.props.clienteId} editingUnidade={unidadeFormDialogState.props.editingUnidade} onSuccess={() => { unidadeFormDialogState.props?.onSuccess?.(); closeUnidadeFormDialog(); }} />}
      {lancamentoConvenioDialogState.open && <LancamentoForm open={true} onOpenChange={(open) => !open && closeLancamentoConvenioDialog()} convenioId={lancamentoConvenioDialogState.props?.convenioId} token={lancamentoConvenioDialogState.props?.token} lancamentoToEdit={lancamentoConvenioDialogState.props?.lancamentoToEdit} />}
      {gerenciarBloqueioConvenioDialogState.open && gerenciarBloqueioConvenioDialogState.props && <GerenciarBloqueioConvenioDialog open={true} onOpenChange={(open) => !open && closeGerenciarBloqueioConvenioDialog()} {...gerenciarBloqueioConvenioDialogState.props} />}
      {liquidarFaturaConvenioDialogState.open && liquidarFaturaConvenioDialogState.props && (
        <LiquidarFaturaConvenioDialog
          open={true}
          onOpenChange={(open) => !open && closeLiquidarFaturaConvenioDialog()}
          {...liquidarFaturaConvenioDialogState.props}
          onSuccess={() => {
            liquidarFaturaConvenioDialogState.props?.onSuccess?.();
            closeLiquidarFaturaConvenioDialog();
          }}
        />
      )}
    </LayoutContext.Provider>
  );
};
