import React, { useEffect, useMemo, useState } from "react";
import AtButton from "../../atoms/AtButton";
import AtIcon from "../../atoms/AtIcon";
import AtTypographic from "../../atoms/AtTypographic";
import { MlImagePickerProps } from "./types";
import AtImage from "../../atoms/AtImage";
import AtModal from "../../atoms/AtModal";
import { ModalBody, ModalContent } from "@heroui/modal";
export * from "./types";

const MlImagePicker = (inputProps: MlImagePickerProps) => {
  const props: MlImagePickerProps = useMemo<MlImagePickerProps>(() => {
    return {
      color: "nuetral1",
      radius: "md",
      preview: false,
      buttons: {
        upload: {
          color: "blue1",
          variant: "solid",
          ...inputProps.buttons?.upload,
        },
        view: {
          color: "blue1",
          variant: "bordered",
          ...inputProps.buttons?.view,
        },
        delete: {
          color: "fbRed2",
          variant: "bordered",
          ...inputProps.buttons?.delete,
        },
      },
      ...inputProps,
    } as MlImagePickerProps;
  }, [inputProps]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  useEffect(() => {
    props.onChange?.(file);

    // Crear URL de previsualización cuando se selecciona un archivo
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);

      // Limpieza de memoria
      return () => URL.revokeObjectURL(objectUrl);
    } else {
      setPreviewUrl(null);
    }
  }, [file]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFile(e.target.files[0]);
    }
  };

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleViewClick = () => {
    /* if (previewUrl) {
            window.open(previewUrl, '_blank');
        } */
    setShowModal((prev) => !prev);
  };

  const handleDeleteClick = () => {
    setFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      <div
        className={`
        flex
        flex-col
        w-full
        gap-2
        bg-light-neutral8
        p-[10px]
        rounded-[4px]
        `}
      >
        <div className="flex flex-row justify-between items-center gap-4 w-full">
          <div className="flex flex-1 items-center gap-2 min-w-0">
            <div className="flex justify-center items-center gap-2 bg-light-neutral7 p-2 rounded-full w-[38px] h-[38px]">
              <AtIcon
                name="ant-design:file-outlined"
                library="iconify"
                color="blue1"
                colorSource="text-color"
                size={16}
              />
            </div>
            {props.label && (
              <AtTypographic
                level="p"
                color={props.color}
                colorSource="text-color"
                className="truncate"
              >
                {props.label}
              </AtTypographic>
            )}

            {props.placeholder && !file && (
              <AtTypographic
                level="p"
                color={props.color}
                colorSource="text-color"
                className="truncate italic"
              >
                {props.placeholder}
              </AtTypographic>
            )}
            {!props.placeholder && !file && (
              <AtTypographic
                level="p"
                color={props.color}
                colorSource="text-color"
                className="truncate"
              >
                --
              </AtTypographic>
            )}
            {file && (
              <div className="flex flex-col gap-2">
                <AtTypographic
                  level="p"
                  color={props.color}
                  colorSource="text-color"
                  className="truncate"
                >
                  <span className="truncate">{file.name}</span>
                  <AtIcon
                    name="mdi:check-circle-outline"
                    library="iconify"
                    color="green1"
                    colorSource="text-color"
                  />
                </AtTypographic>
                <AtTypographic
                  level="p"
                  color={props.color}
                  colorSource="text-color"
                  className="truncate"
                >
                  <span className="truncate">
                    {(file.size / (1024 * 1024)).toFixed(2)} MB
                  </span>
                  <span className="truncate"> | </span>
                  <span className="truncate">{file.type}</span>
                </AtTypographic>
              </div>
            )}
          </div>

          <div className="flex gap-2 shrink-0">
            {props.readonly && (
              <AtButton
                size="sm"
                variant="bordered"
                color="blue4"
                {...props.buttons?.view}
                onClick={handleViewClick}
                className="p-2 border-light-blue4"
              >
                <AtIcon
                  color={props.buttons?.view?.color ?? "blue4"}
                  library="iconify"
                  name="ant-design:eye-outlined"
                  colorSource="text-color"
                />
              </AtButton>
            )}
            {!props.readonly &&
              (!file ? (
                <AtButton
                  onClick={handleUploadClick}
                  className="flex items-center gap-2 bg-light-blue1 text-light-neutral9"
                >
                  <AtIcon
                    name="material-symbols:add-circle-outline-rounded"
                    library="iconify"
                    color="neutral9"
                    colorSource="text-color"
                  />
                  <span className="truncate">Subir documento</span>
                </AtButton>
              ) : (
                <AtButton
                  size="sm"
                  variant="bordered"
                  color="blue4"
                  {...props.buttons?.view}
                  onClick={handleUploadClick}
                  className="p-2 border-light-blue4"
                >
                  <AtIcon
                    name="material-symbols:edit-outline-rounded"
                    library="iconify"
                    color="blue4"
                    colorSource="text-color"
                  />
                </AtButton>
              ))}

            {!props.readonly && file && (
              <div className="flex items-center gap-2">
                <AtButton
                  size="sm"
                  variant="bordered"
                  color="blue4"
                  {...props.buttons?.view}
                  onClick={handleViewClick}
                  className="p-2 border-light-blue4"
                >
                  <AtIcon
                    color={props.buttons?.view?.color ?? "blue4"}
                    library="iconify"
                    name="ant-design:eye-outlined"
                    colorSource="text-color"
                  />
                </AtButton>
                <AtButton
                  size="sm"
                  variant="bordered"
                  color="fbRed2"
                  {...props.buttons?.delete}
                  onClick={handleDeleteClick}
                  className="p-2 border-light-fbRed2"
                >
                  <AtIcon
                    color={props.buttons?.delete?.color ?? "fbRed2"}
                    library="iconify"
                    name="ant-design:delete-outlined"
                    colorSource="text-color"
                  />
                </AtButton>
              </div>
            )}
          </div>
        </div>

        {previewUrl && props.preview && (
          <div className="mt-2 w-full">
            <AtImage
              src={previewUrl}
              alt="Preview"
              className="border rounded-lg w-full max-h-64 object-contain"
            />
          </div>
        )}
        {/* //TODO: ATFILE */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/*"
          className="hidden"
        />
      </div>
      {previewUrl && showModal && (
        <AtModal
          isOpen={showModal}
          onOpenChange={handleViewClick}
          backdrop="blur" // Opcional: efecto de desenfoque en el fondo
        >
          <ModalContent className="p-2">
            <ModalBody className="flex justify-center items-center p-0">
              <AtImage
                loading="lazy"
                src={previewUrl}
                alt="Preview"
                className="w-auto max-w-full h-auto max-h-[80vh] object-contain"
              />
            </ModalBody>
          </ModalContent>
        </AtModal>
      )}
    </>
  );
};

export default MlImagePicker;
