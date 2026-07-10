import React, { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { OrForm } from "~/lib/atomic/organisms";
import { useClient } from "~/hooks/useClient";
import { useLegalEntity } from "~/hooks/useLegalEnteties";
import { useCollaborators } from "~/hooks/useCollaborators";
import { useDashboardStore } from "~/store/dashboardStore";
import { ClientRole, CreateClientVariables } from "~/api/client/types";
import { CreateLegalEntityVariables } from "~/api/legalEntity/types";
import useClientsForms from "~/pages/clients/useClientsForms";
import { PersonFilterEnum } from "~/pages/clients/@types";
import useClientsPage from "~/pages/clients/useClientsPage";
import { s } from "framer-motion/client";

interface UserFormProps {
  onBack: () => void;
  typeForm: "personaMoral" | "personaFisica" | string;
  role: string;
  refetch: () => void;
}

export const UserForm = () => {
  const { inputsForForm, form } = useClientsForms();

  return (
    <div className="p-4">
      <OrForm form={form} inputs={inputsForForm} />
    </div>
  );
};
