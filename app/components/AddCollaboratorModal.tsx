import { Dialog, Transition } from "@headlessui/react";
import { Fragment } from "react";
import { AtButton } from "~/lib/atomic";
import ComboInputCustom from "./ComboInput";

export interface AddCollaboratorModalProps {
  isOpen: boolean;
  onClose: () => void;
  handleAddCollaborator: () => void;
  setSearchQuery: (query: string) => void;
  setSelectedCollaborator: (collaborator: any) => void;
  setSelectedCollaboratorOld?: (collaborator: any) => void;
  selectedCollaborator: any | null;
  selectedCollaboratorOld?: any | null;
  collaborators: any[] | null;
  collaboratorsOlds?: any[] | null;
  type: "add" | "change" | "remove";
  title: string;
  isLoading?: boolean;
}

const AddCollaboratorModal = ({
  isOpen,
  onClose,
  handleAddCollaborator,
  setSelectedCollaborator,
  setSearchQuery,
  collaborators,
  selectedCollaborator,
  collaboratorsOlds,
  selectedCollaboratorOld,
  setSelectedCollaboratorOld,
  type,
  title,
  isLoading,
}: AddCollaboratorModalProps) => {
  return (
    <Transition appear show={isOpen} as={Fragment}>
      <Dialog as="div" className="z-50 relative" onClose={onClose}>
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm" />
        </Transition.Child>
        <div className="fixed inset-0 overflow-y-auto">
          <div className="flex justify-center items-center p-4 min-h-full text-center">
            <Transition.Child
              as={Fragment}
              enter="ease-out duration-300"
              enterFrom="opacity-0 scale-95"
              enterTo="opacity-100 scale-100"
              leave="ease-in duration-200"
              leaveFrom="opacity-100 scale-100"
              leaveTo="opacity-0 scale-95"
            >
              <Dialog.Panel className="bg-white shadow-xl p-6 rounded-xl w-full max-w-md overflow-hidden text-left align-middle transition-all transform">
                <div className="pb-4 border-gray-200 border-b">
                  <Dialog.Title
                    as="h3"
                    className="flex flex-col gap-1 font-semibold text-light-neutral1 text-base"
                  >
                    {title}
                  </Dialog.Title>
                </div>

                <div className="flex flex-col gap-4 mt-4">
                  {type === "change" &&
                    collaboratorsOlds &&
                    setSelectedCollaboratorOld && (
                      <div>
                        <ComboInputCustom
                          label={"Selecciona el colaborador a cambiar"}
                          required
                          setSelected={setSelectedCollaboratorOld}
                          selected={selectedCollaboratorOld}
                          setQuery={setSearchQuery}
                          filteredItems={collaboratorsOlds}
                          searchQuery={""}
                        />
                      </div>
                    )}
                  <ComboInputCustom
                    label={
                      type === "add"
                        ? "Selecciona el colaborador"
                        : type === "remove"
                        ? "Selecciona el colaborador a remover"
                        : "Selecciona el nuevo colaborador"
                    }
                    required
                    setSelected={setSelectedCollaborator}
                    selected={selectedCollaborator}
                    setQuery={setSearchQuery}
                    filteredItems={collaborators}
                    searchQuery={""}
                  />
                </div>

                <div className="flex justify-end gap-2 mt-6">
                  <AtButton color="blue1" variant="light" onPress={onClose}>
                    Cancelar
                  </AtButton>
                  <AtButton
                    isLoading={isLoading}
                    variant="solid"
                    color="blue4"
                    onClick={handleAddCollaborator}
                  >
                    {type === "add" && "Asignar colaborador"}
                    {type === "remove" && "Remover colaborador"}
                    {type === "change" && "Cambiar colaborador"}
                  </AtButton>
                </div>
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
};

export default AddCollaboratorModal;
