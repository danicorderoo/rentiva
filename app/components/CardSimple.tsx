export interface CardSimpleProps {
  name: string;
  value: string;
}

const CardSimple = ({ name, value }: CardSimpleProps) => {
  return (
    <div
      className={`flex-shrink-0 w-32 h-16 p-2 rounded-lg shadow-sm hover:bg-light-neutral8 transition-colors`}
    >
      <div className={`text-xs font-medium mb-2`}>{name}</div>
      <div className="text-sm font-semibold text-light-neutral1">{value}</div>
    </div>
  );
};

export default CardSimple;
