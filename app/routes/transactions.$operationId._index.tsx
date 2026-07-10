import { useNavigate, useParams } from "@remix-run/react";
import { useEffect } from "react";
import { OwnerEntityRefType } from "~/api/transactions/types";
import { AtLoader } from "~/lib/atomic";
import { useTransaction } from "~/hooks";
import { TmDashboard } from "~/lib/atomic/templates";
import { PersonFilterEnum } from "~/pages/clients/@types";
import { useSettingsPage } from "~/pages/settings/useSettingsPage";
import Transaction from "~/pages/singles/Sections/Transaction";

export default function SingleOperations() {
  const navigate = useNavigate();
  const { getTransactionById } = useTransaction();
  const { operationId } = useParams();
  const { user } = useSettingsPage();

  const { data, loading, error, refetch } = getTransactionById;

  const handleRefetch = () => {
    refetch({
      getTransactionByIdId: operationId,
      collaboratorId: user?._id,
    });
  };

  useEffect(() => {
    handleRefetch();
  }, [operationId, user]);

  const dataTransaction = data?.getTransactionById;

  return (
    <div className="relative flex bg-light-blue1 w-full h-screen overflow-hidden">
      <TmDashboard marginRight="w-[48px]">
        {!loading ? (
          data?.getTransactionById && (
            <Transaction
              tags={[
                (dataTransaction?.owner as any)?.ownerType ===
                OwnerEntityRefType.Client
                  ? PersonFilterEnum.FISIC
                  : PersonFilterEnum.LEGAL,
                "OWNER",
              ]}
              onBack={() => {
                navigate(-1);
              }}
              refetch={handleRefetch}
              setIsCreate={() => {}}
              operation={data?.getTransactionById}
            />
          )
        ) : (
          <div className="flex justify-center items-center w-full h-full">
            <AtLoader variant="plus-icon" size="3xl" color="blue4" />
          </div>
        )}
      </TmDashboard>
    </div>
  );
}
