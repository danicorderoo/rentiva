import { Button } from "@heroui/button";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
} from "@heroui/drawer";
import { useDisclosure } from "@heroui/modal";
import { MlButtonDrawerProps } from "./types";
export * from "./types";

const MlButtonDrawer = ({ children, title }: MlButtonDrawerProps) => {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();

  return (
    <div className="fixed top-1/2 right-0 transform -translate-y-20 z-50">
      <Button
        key="contacto"
        className="h-10 capitalize -rotate-90 origin-right transform -translate-x-5 rounded-b-none bg-DarkBlue text-white text-lg font-bold"
        color="primary"
        variant="solid"
        onPress={onOpen}
      >
        {title}
      </Button>
      <Drawer backdrop="blur" isOpen={isOpen} onOpenChange={onOpenChange}>
        <DrawerContent>
          {(onClose) => (
            <>
              <DrawerHeader className="flex flex-col gap-1">
                {title}
              </DrawerHeader>
              <DrawerBody>{children}</DrawerBody>
              <DrawerFooter></DrawerFooter>
            </>
          )}
        </DrawerContent>
      </Drawer>
    </div>
  );
};

export default MlButtonDrawer;
