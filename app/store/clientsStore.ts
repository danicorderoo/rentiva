import { create } from "zustand";
import { Clients, User } from "~/pages/clients/@types";

interface ClientsStore {
  clients: Clients[];
  clientsLegal: Clients[];
  clientsFisic: Clients[];
  deleteClient: (id: string) => void;
  archiveClient: (id: string) => void;
  addCollaborator: (clientId: string, collaborator: User) => void;
  removeCollaborator: (clientId: string, collaboratorId: string) => void;
  updateCollaborator: (clientId: string, collaborator: User) => void;
  setFisicClients: (clients: any[]) => void;
  setLegalClients: (clients: any[]) => void;
}

export const useClientStore = create<ClientsStore>((set) => ({
  clients: [],
  clientsLegal: [],
  clientsFisic: [],

  // Eliminar un cliente completamente
  deleteClient: (id) =>
    set((state) => ({
      clients: state.clients.filter((client) => client.id !== id),
    })),

  // Archivar un cliente (añadir identificador de archivado)
  archiveClient: (id) =>
    set((state) => ({
      clients: state.clients.map((client) =>
        client.id === id ? { ...client, archived: true } : client,
      ),
    })),

  // Añadir un colaborador a un cliente
  addCollaborator: (clientId, collaborator) =>
    set((state) => ({
      clients: state.clients.map((client) =>
        client.id === clientId
          ? {
              ...client,
              colaborators: [...client.colaborators, collaborator],
            }
          : client,
      ),
    })),

  // Eliminar un colaborador de un cliente
  removeCollaborator: (clientId, collaboratorId) =>
    set((state) => ({
      clients: state.clients.map((client) =>
        client.id === clientId
          ? {
              ...client,
              colaborators: client.colaborators.filter(
                (colab) => colab.id !== collaboratorId,
              ),
            }
          : client,
      ),
    })),

  // Actualizar un colaborador en un cliente
  updateCollaborator: (clientId, collaborator) =>
    set((state) => ({
      clients: state.clients.map((client) =>
        client.id === clientId
          ? {
              ...client,
              colaborators: client.colaborators.map((colab) =>
                colab.id === collaborator.id ? collaborator : colab,
              ),
            }
          : client,
      ),
    })),

  setFisicClients(clients) {
    set({ clientsFisic: clients });
  },

  setLegalClients(clients) {
    set({ clientsLegal: clients });
  },
}));
