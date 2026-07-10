interface InfoPageProps {
  currentPage: number;
  totalItems: number;
  totalPages: number;
  fallback?: React.ReactNode;
}

const InfoPage = ({
  currentPage,
  totalPages,
  totalItems,
  fallback,
}: InfoPageProps) => {
  if (totalItems === 0)
    return (
      <div className="text-sm text-gray-600">
        {fallback ?? "No hay resultados"}
      </div>
    );

  return (
    <div className="text-sm text-gray-600">
      Mostrando <strong>{currentPage}</strong>-<strong>{totalPages}</strong> de{" "}
      {totalItems} resultados
    </div>
  );
};

export default InfoPage;
