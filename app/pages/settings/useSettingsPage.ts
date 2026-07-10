import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import {
  UpdateCollaboratorVariables,
  UpdateLogInCollaboratorInput,
} from "~/api/collaborators/types";
import { UpdateWorkspaceInput } from "~/api/workspace/types";
import { useWorkspace } from "~/hooks/useWorkspace";
import { TabsCustom } from "~/pages/clients/@types";
import { hasMissingConfig } from "~/utils";
import { ChipNotificationsProps } from "~/components/ChipNotifications";
import { useClient, useToast } from "~/hooks";

export const useSettingsPage = () => {
  const { showToast } = useToast();

  const { getCurrentLoginUser, updateLogInCollaborator } = useClient();
  const { updateWorkspace, getWorkspace } = useWorkspace();

  const { data, refetch: refetchWorkspace } = getWorkspace;
  const { data: userDataResponse, refetch: refetchUser } = getCurrentLoginUser;

  const workspace = data?.getWorkspace;
  const dataUser = userDataResponse?.getCurrentLoginUser;

  const [view, setView] = useState<boolean>(true);
  const [edit, setEdit] = useState<boolean>(false);
  const [loadingUpdateWorkspace, setLoadingUpdateWorkspace] =
    useState<boolean>(false);

  const didInitWorkspace = useRef(false);
  const didInitUser = useRef(false);

  const hasMissing = useMemo(
    () =>
      userDataResponse?.getCurrentLoginUser
        ? hasMissingConfig(userDataResponse?.getCurrentLoginUser)
        : false,
    [userDataResponse?.getCurrentLoginUser],
  );

  const ChipNotifications: ChipNotificationsProps[] = useMemo(
    () => [
      ...(hasMissing
        ? [
            {
              key: "2",
              label: "Faltan datos en tu configuración",
              type: "warning" as const,
              customColor: "text-light-blue4",
            },
          ]
        : []),
    ],
    [hasMissing],
  );

  const formWorkspaces = useForm<UpdateWorkspaceInput>({
    mode: "onTouched",
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      logo: "",
      address: {
        country: "",
        zip: "",
        street: "",
        city: "",
        interior: "",
        neighbor: "",
        number: "",
        province: "",
      },
      dataBank: {
        bankName: "",
        beneficiary: "",
        CLABE: "",
        invoice: "",
      },
    },
  });

  const formUser = useForm<UpdateCollaboratorVariables>({
    mode: "onTouched",
    defaultValues: {
      data: {
        collaboratorStatus: "ACTIVE",
        name: "",
        surename: "",
        email: "",
        phone: "",
        photo: "",
        address: {
          street: "",
          country: "",
          zip: "",
          city: "",
          interior: "",
          neighbor: "",
          number: "",
          province: "",
        },
      },
    },
  });

  useEffect(() => {
    if (!workspace) return;
    if (didInitWorkspace.current) return;

    formWorkspaces.reset({
      name: workspace?.name ?? "",
      email: workspace?.email ?? "",
      phone: workspace?.phone ?? "",
      logo: workspace?.logo ?? "",
      address: {
        country: workspace?.address?.country ?? "",
        zip: workspace?.address?.zip ?? "",
        street: workspace?.address?.street ?? "",
        province: workspace?.address?.province ?? "",
        city: workspace?.address?.city ?? "",
        interior: workspace?.address?.interior ?? "",
        neighbor: workspace?.address?.neighbor ?? "",
        number: workspace?.address?.number ?? "",
      },
      dataBank: {
        bankName: workspace?.bank?.bankName ?? "",
        beneficiary: workspace?.bank?.beneficiary ?? "",
        CLABE: workspace?.bank?.CLABE ?? "",
        invoice: workspace?.bank?.invoice ?? "",
      },
    });

    didInitWorkspace.current = true;
  }, [workspace]);

  useEffect(() => {
    if (!dataUser) return;
    if (didInitUser.current) return;

    formUser.reset({
      data: {
        collaboratorRol: "OWNER",
        collaboratorStatus: "ACTIVE",
        name: dataUser?.name ?? "",
        surename: dataUser?.surename ?? "",
        email: dataUser?.email ?? "",
        phone: dataUser?.phone ?? "",
        photo: dataUser?.photo ?? "",
        address: {
          country: dataUser?.address?.country ?? "",
          zip: dataUser?.address?.zip ?? "",
          street: dataUser?.address?.street ?? "",
          city: dataUser?.address?.city ?? "",
          interior: dataUser?.address?.interior ?? "",
          neighbor: dataUser?.address?.neighbor ?? "",
          number: dataUser?.address?.number ?? "",
          province: dataUser?.address?.province ?? "",
        },
      },
    });

    didInitUser.current = true;
  }, [dataUser]);

  const togleEdit = () => setEdit((p) => !p);
  const togleView = () => setView((p) => !p);

  const handleClickSaveWorkspace = formWorkspaces.handleSubmit(
    async (formValues: UpdateWorkspaceInput) => {
      try {
        setLoadingUpdateWorkspace(true);

        await updateWorkspace[0]({
          variables: { data: formValues },
        });

        await refetchWorkspace();
        setEdit(false);
        setLoadingUpdateWorkspace(false);
        // NO resetear didInitWorkspace para evitar que se pierda el logo
        // didInitWorkspace.current = false;
        showToast({
          type: "success",
          title: "Datos guardados con éxito",
        });
      } catch (error: any) {
        setLoadingUpdateWorkspace(false);
        console.error("Error updating workspace:", error);
        showToast({
          type: "warning",
          title: "Error al guardar tus datos",
        });
      }
    },
  );

  const handleClickSaveUser = formUser.handleSubmit(
    async (formValues: UpdateCollaboratorVariables) => {
      try {
        setLoadingUpdateWorkspace(true);
        await updateLogInCollaborator[0]({
          variables: {
            data: formValues.data as UpdateLogInCollaboratorInput,
          },
        });

        refetchUser();
        setEdit(false);
        setLoadingUpdateWorkspace(false);
        didInitUser.current = false;
        showToast({
          type: "success",
          title: "Datos guardados con éxito",
        });
      } catch (error: any) {
        setLoadingUpdateWorkspace(false);
        console.error("Error updating user:", error);
        showToast({
          type: "warning",
          title: "Error al guardar tus datos",
        });
      }
    },
  );

  const handleClickSave = () => {
    if (!view) {
      handleClickSaveWorkspace();
    } else {
      handleClickSaveUser();
    }
  };

  const simpleTabsOwner: TabsCustom[] = [
    { key: "inmobiliaria", title: "Datos inmobiliaria" },
    { key: "cuenta", title: "Cuenta" },
  ];
  const simpleTabsOthers: TabsCustom[] = [{ key: "cuenta", title: "Cuenta" }];

  return {
    workspace,
    user: dataUser,
    formWorkspaces,
    formUser,
    edit,
    view,
    handleClickSave,
    togleView,
    togleEdit,
    loadingUpdateWorkspace,
    simpleTabsOwner,
    simpleTabsOthers,
    ChipNotifications,
  };
};
