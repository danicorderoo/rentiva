import { useCallback, useEffect, useMemo, useState } from "react";
import { useCollaborators } from "../../hooks/useCollaborators";
import { CreateClientVariables } from "~/api/client/types";
import { CreateLegalEntityVariables } from "~/api/legalEntity/types";
import { CollaboratorPageInput, RolEnum } from "~/api/collaborators/types";
import { PersonFilterEnum } from "~/pages/clients/@types";
import {
  inputsCreateLegal1,
  inputsCreateLegal2,
} from "~/utils/forms/formsCreateLegal";
import { inputsCreateClients } from "~/utils/forms/formsCreateClient";

export interface Option {
  id: string;
  name: string;
}

export const useClientsForms = () => {
  const { getCollaborators } = useCollaborators();
  const [submit, setSubmit] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selected, setSelected] = useState<Option | null>(null);
  const [searchQuery2, setSearchQuery2] = useState<string>("");
  const [selected2, setSelected2] = useState<Option | null>(null);
  const [typeForm, setTypeForm] = useState<string | null>(null);
  const [role, setRole] = useState<Option | null>(null);

  const inputVariables: CollaboratorPageInput = useMemo(
    () => ({
      page: 1,
      limit: 10,
      query: searchQuery,
      rol: RolEnum.MANAGER,
    }),
    [searchQuery],
  );

  const { data, refetch } = getCollaborators;

  const refetchColaborators = useCallback(() => {
    refetch({ input: inputVariables });
  }, [inputVariables]);

  useEffect(() => {
    refetchColaborators();
  }, []);

  useEffect(() => {
    refetchColaborators();
  }, [searchQuery]);

  const formsConfig = {
    personaFisica: {
      inputs: inputsCreateClients,
      fields: {} as CreateClientVariables,
    },
    personaMoral: {
      inputs: [...inputsCreateLegal1, ...inputsCreateLegal2],
      fields: {} as CreateLegalEntityVariables,
    },
  };

  const collaborators = useMemo(() => {
    const list = data?.getCollaborators?.collaborators;
    if (!Array.isArray(list)) return [];
    return list.map((collaborator) => ({
      id: collaborator._id,
      name: `${collaborator.name} ${collaborator.surename}`,
    }));
  }, [data]);

  const filteredCollaborators = useMemo(() => {
    if (searchQuery === "" || !collaborators) {
      return collaborators;
    }
    return collaborators.filter((collaborator) =>
      collaborator.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [collaborators, searchQuery]);

  const filteredCollaborators2 = useMemo(() => {
    if (searchQuery2 === "" || !collaborators) {
      return collaborators;
    }
    return collaborators.filter((collaborator) =>
      collaborator.name.toLowerCase().includes(searchQuery2.toLowerCase()),
    );
  }, [collaborators, searchQuery2]);

  return {
    inputsCreateClients,
    representative: {
      inputsCreateLegal1,
      searchQuery,
      setSearchQuery,
      selected,
      setSelected,
    },
    contact: {
      inputsCreateLegal2,
      searchQuery2,
      setSearchQuery2,
      selected2,
      setSelected2,
    },
    formsConfig,
    collaborators,
    filteredCollaborators,
    filteredCollaborators2,
    submit,
    setSubmit,
    setTypeForm,
    setRole,
    typeForm,
    role,
  };
};

export default useClientsForms;
