import { Select, SelectItem } from "@heroui/select";
import { Icon } from "@iconify/react";
import { useNavigate } from "@remix-run/react";
import { useState } from "react";
import useFirebaseAuth from "~/lib/hooks/useFirebaseAuth";
import { setDemoRole } from "~/mocks";
import { TypeRole, roleLabels, useLoginStore } from "~/store/loginStore";

// Tarjeta "Entrar como demo": elige uno de los 6 roles y entra con el
// usuario ficticio, sin credenciales. Solo tiene sentido en modo demo.
const DemoLoginCard = () => {
  const navigate = useNavigate();
  const { loginWithEmail } = useFirebaseAuth();
  const { setRole } = useLoginStore();
  const [role, setSelectedRole] = useState<TypeRole>(TypeRole.OWNER);
  const [loading, setLoading] = useState(false);

  const handleDemoLogin = async () => {
    setLoading(true);
    try {
      // El rol elegido alimenta a los mocks (GetCurrentLoginUser/GetWorkspace)
      // y se persiste en localStorage("userRole") vía setRole.
      setDemoRole(role);
      setRole(role);
      await loginWithEmail("demo@rentiva.mx", "demo");
      navigate("/dashboard");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-3 p-4 border border-light-blue6 rounded-xl bg-light-blue8">
      <div className="flex items-center gap-2">
        <Icon
          icon="material-symbols:play-circle-outline-rounded"
          className="size-5 text-light-blue2"
        />
        <span className="font-semibold text-light-blue1 text-sm">
          Explora la plataforma con datos de ejemplo
        </span>
      </div>
      <Select
        aria-label="Rol del demo"
        size="sm"
        variant="bordered"
        selectedKeys={[role]}
        disallowEmptySelection
        onSelectionChange={(keys) => {
          const value = Array.from(keys)[0];
          if (value) setSelectedRole(value as TypeRole);
        }}
      >
        {Object.values(TypeRole).map((value) => (
          <SelectItem key={value}>{roleLabels[value]}</SelectItem>
        ))}
      </Select>
      <button
        type="button"
        onClick={handleDemoLogin}
        disabled={loading}
        className="bg-light-blue2 hover:bg-light-blue1 disabled:opacity-60 px-4 py-2 rounded-lg w-full font-semibold text-light-neutral8 text-sm transition-colors"
      >
        {loading ? "Entrando..." : "Entrar como demo"}
      </button>
    </div>
  );
};

export default DemoLoginCard;
