/* eslint-disable @typescript-eslint/no-explicit-any */
// Equipo de la inmobiliaria ficticia (gerentes y asesores).

export function seedCollaborators(): any[] {
  const adviser = {
    _id: "demo-collab-3",
    name: "Paola",
    surename: "Cervantes Luna",
    email: "paola.cervantes@rentiva.mx",
    phone: "+525551112233",
    photo: "/images/avatar.webp",
    status: "ACTIVE",
    rol: "ADVISER",
  };

  return [
    {
      _id: "demo-collab-1",
      name: "Marina",
      surename: "Robles Estrada",
      email: "marina.robles@rentiva.mx",
      phone: "+525551110001",
      photo: "/images/avatar.webp",
      status: "ACTIVE",
      rol: "MANAGER",
      adviser: null,
      clients: [],
    },
    {
      _id: "demo-collab-2",
      name: "Diego",
      surename: "Anaya Fuentes",
      email: "diego.anaya@rentiva.mx",
      phone: "+525551110002",
      photo: "/images/avatar.webp",
      status: "ACTIVE",
      rol: "MANAGER",
      adviser: null,
      clients: [],
    },
    {
      ...adviser,
      adviser: null,
      clients: [
        {
          __typename: "ClientByCollaborator",
          _id: "demo-client-1",
          name: "Rodrigo",
          surename: "Manzanares Villa",
          email: "rodrigo.manzanares@correo-demo.mx",
          properties: [],
          numberOfProperties: 2,
        },
      ],
    },
    {
      _id: "demo-collab-4",
      name: "Sergio",
      surename: "Villaseñor Ponce",
      email: "sergio.villasenor@rentiva.mx",
      phone: "+525551110004",
      photo: "/images/avatar.webp",
      status: "ACTIVE",
      rol: "ADVISER",
      adviser: null,
      clients: [
        {
          __typename: "ClientByCollaborator",
          _id: "demo-client-2",
          name: "Lucía",
          surename: "Serrato Ibáñez",
          email: "lucia.serrato@correo-demo.mx",
          properties: [],
          numberOfProperties: 3,
        },
      ],
    },
    {
      _id: "demo-collab-5",
      name: "Ximena",
      surename: "Alcántara Mora",
      email: "ximena.alcantara@rentiva.mx",
      phone: "+525551110005",
      photo: "/images/avatar.webp",
      status: "PENDING",
      rol: "ADVISER",
      adviser: null,
      clients: [],
    },
  ];
}
