import { AtLoader } from "~/lib/atomic";

const Loading = () => {
  return (
    <div className="flex flex-col justify-center items-center bg-light-neutral8 w-screen h-screen">
      <AtLoader variant="plus-icon" size="3xl" color="blue4" />
    </div>
  );
};

export default Loading;
