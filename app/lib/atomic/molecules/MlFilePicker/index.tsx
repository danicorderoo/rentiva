import React, { useEffect, useMemo, useState } from "react";
import AtButton from "../../atoms/AtButton";
import AtIcon from "../../atoms/AtIcon";
import AtTypographic from "../../atoms/AtTypographic";
import { MlFilePickerProps } from "./types";
import AtImage from "../../atoms/AtImage";
import AtModal from "../../atoms/AtModal";
import { ModalBody, ModalContent } from "@heroui/modal";
export * from "./types";

const MlFilePicker = (inputProps: MlFilePickerProps) => {
  const props: MlFilePickerProps = useMemo<MlFilePickerProps>(() => {
    return {
      color: "neutral1",
      radius: "md",
      preview: false,
      fileType: "document",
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
    } as MlFilePickerProps;
  }, [inputProps]);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [existingFileUrl, setExistingFileUrl] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [showModal, setShowModal] = useState<boolean>(false);

  // Cargar archivo existente desde el valor del formulario
  useEffect(() => {
    console.log("[MlFilePicker] props.value changed:", {
      value: props.value,
      type: typeof props.value,
      name: props.name,
      uploadKey: props.uploadKey,
      currentFile: file?.name,
      currentExistingUrl: existingFileUrl,
    });

    // Si el valor es una URL string y no hay archivo nuevo seleccionado
    if (props.value && typeof props.value === "string") {
      if (props.value !== existingFileUrl) {
        console.log("[MlFilePicker] Setting existingFileUrl:", props.value);
        setExistingFileUrl(props.value);
      }
    } else if (!props.value) {
      // Si el valor es null/undefined, limpiar
      console.log("[MlFilePicker] Clearing existingFileUrl");
      setExistingFileUrl(null);
    }
  }, [props.value]);

  // Configurar accept basado en el tipo de archivo
  const acceptTypes = useMemo(() => {
    if (props.accept) return props.accept;

    switch (props.fileType) {
      case "image":
        return "image/*";
      case "document":
        return ".pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx";
      case "both":
        return "image/*,.pdf,.doc,.docx,.txt,.xls,.xlsx,.ppt,.pptx";
      default:
        return "*/*";
    }
  }, [props.fileType, props.accept]);

  // Determinar si el archivo es una imagen
  const isImage = (file: File) => {
    return file.type.startsWith("image/");
  };

  // Extensión a partir de un nombre de archivo o URL (ignora query/hash)
  const getExtension = (nameOrUrl: string) =>
    nameOrUrl.split(/[?#]/)[0].split(".").pop()?.toLowerCase() ?? "";

  const IMAGE_EXTENSIONS = [
    "jpg",
    "jpeg",
    "png",
    "gif",
    "webp",
    "bmp",
    "svg",
    "avif",
  ];

  // Tipo de vista previa: imagen, pdf (visor nativo) u "other" (sin preview)
  const previewKind: "image" | "pdf" | "other" = useMemo(() => {
    if (file) {
      if (file.type.startsWith("image/")) return "image";
      if (file.type === "application/pdf" || getExtension(file.name) === "pdf")
        return "pdf";
      return "other";
    }
    if (existingFileUrl) {
      const ext = getExtension(existingFileUrl);
      if (IMAGE_EXTENSIONS.includes(ext)) return "image";
      if (ext === "pdf") return "pdf";
      return "other";
    }
    return "other";
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [file, existingFileUrl]);

  // Generar la URL de vista previa (object URL para archivos nuevos,
  // la URL directa para archivos existentes) y liberarla al cambiar/desmontar
  useEffect(() => {
    if (file) {
      const objectUrl = URL.createObjectURL(file);
      setPreviewUrl(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    }
    if (existingFileUrl) {
      setPreviewUrl(existingFileUrl);
      return;
    }
    setPreviewUrl(null);
  }, [file, existingFileUrl]);

  // Obtener el icono apropiado según el tipo de archivo
  const getFileIcon = (file?: File) => {
    if (!file) {
      return props.fileType === "image"
        ? "ant-design:picture-outlined"
        : "ant-design:file-outlined";
    }

    if (isImage(file)) {
      return "ant-design:picture-outlined";
    }

    const extension = file.name.split(".").pop()?.toLowerCase();
    switch (extension) {
      case "pdf":
        return "ant-design:file-pdf-outlined";
      case "doc":
      case "docx":
        return "ant-design:file-word-outlined";
      case "xls":
      case "xlsx":
        return "ant-design:file-excel-outlined";
      case "ppt":
      case "pptx":
        return "ant-design:file-ppt-outlined";
      default:
        return "ant-design:file-outlined";
    }
  };

  // Obtener el texto del botón según el tipo
  const getUploadButtonText = () => {
    switch (props.fileType) {
      case "image":
        return "Subir imagen";
      case "document":
        return "Subir documento";
      case "both":
        return "Subir archivo";
      default:
        return "Subir archivo";
    }
  };

  useEffect(() => {
    if (!file) return;

    props.onChange?.(file);

    // Si hay onFileSelect, notificar al padre
    if (props.onFileSelect) {
      const key = props.uploadKey ?? props.name ?? "file";
      props.onFileSelect(key, file);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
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
    setShowModal(true);
  };

  // Descargar / abrir el archivo (tipos sin vista previa nativa: Word, Excel...)
  const handleDownload = () => {
    if (!previewUrl) return;
    const name =
      file?.name ??
      (existingFileUrl ? getFileNameFromUrl(existingFileUrl) : "archivo");
    const link = document.createElement("a");
    link.href = previewUrl;
    link.download = name;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleDeleteClick = () => {
    setFile(null);
    setExistingFileUrl(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    // Notificar al formulario que el valor es null
    props.onChange?.(null as any);
  };

  // Obtener el nombre del archivo desde la URL
  const getFileNameFromUrl = (url: string) => {
    try {
      const urlObj = new URL(url);
      const pathname = urlObj.pathname;
      const fileName = pathname.split("/").pop() || "archivo";
      return decodeURIComponent(fileName);
    } catch {
      return "Archivo existente";
    }
  };

  const hasFile = file || existingFileUrl;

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
                name={getFileIcon(file ?? undefined)}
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

            {!props.placeholder && !hasFile && (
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

            {!file && existingFileUrl && (
              <div className="flex flex-col gap-2">
                <AtTypographic
                  level="p"
                  color={props.color}
                  colorSource="text-color"
                  className="truncate"
                >
                  <span className="truncate">
                    {getFileNameFromUrl(existingFileUrl)}
                  </span>
                  <AtIcon
                    name="mdi:check-circle-outline"
                    library="iconify"
                    color="green1"
                    colorSource="text-color"
                  />
                </AtTypographic>
                <AtTypographic
                  level="p"
                  color="neutral3"
                  colorSource="text-color"
                  className="text-xs truncate"
                >
                  Archivo existente
                </AtTypographic>
              </div>
            )}
          </div>

          <div className="flex gap-2 shrink-0">
            {props.readonly && hasFile && (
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
              (!hasFile ? (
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
                  <span className="truncate">{getUploadButtonText()}</span>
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

            {!props.readonly && hasFile && (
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

        {previewUrl && props.preview && previewKind === "image" && (
          <div className="mt-2 w-full">
            <AtImage
              src={previewUrl}
              alt="Preview"
              className="border rounded-lg w-full max-h-64 object-contain"
            />
          </div>
        )}

        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept={acceptTypes}
          className="hidden"
        />
      </div>

      {previewUrl && showModal && (
        <AtModal
          isOpen={showModal}
          onOpenChange={() => setShowModal(false)}
          backdrop="blur"
          size={previewKind === "pdf" ? "4xl" : "2xl"}
          classNames={{ closeButton: "top-3 right-3 z-50" }}
        >
          <ModalContent>
            <ModalBody className="flex flex-col justify-center items-center gap-3 p-4 pt-14">
              {previewKind === "image" && (
                <AtImage
                  loading="eager"
                  src={previewUrl}
                  alt="Vista previa"
                  className="w-auto max-w-full h-auto max-h-[80vh] object-contain"
                />
              )}

              {previewKind === "pdf" && (
                <>
                  <iframe
                    src={previewUrl}
                    title="Vista previa del documento"
                    className="border-none rounded-md w-full h-[75vh]"
                  />
                  <AtButton
                    size="sm"
                    variant="solid"
                    color="blue4"
                    onClick={() => window.open(previewUrl, "_blank")}
                    className="flex items-center gap-2 bg-light-blue4 text-light-neutral9"
                  >
                    <AtIcon
                      name="ant-design:export-outlined"
                      library="iconify"
                      color="neutral9"
                      colorSource="text-color"
                    />
                    <span>Abrir en pestaña</span>
                  </AtButton>
                </>
              )}

              {previewKind === "other" && (
                <div className="flex flex-col items-center gap-4 py-10">
                  <AtIcon
                    name={getFileIcon(file ?? undefined)}
                    library="iconify"
                    color="blue1"
                    colorSource="text-color"
                    size={48}
                  />
                  <AtTypographic
                    level="p"
                    color="neutral2"
                    colorSource="text-color"
                    className="text-center"
                  >
                    Vista previa no disponible para este tipo de archivo.
                  </AtTypographic>
                  <AtButton
                    size="sm"
                    variant="solid"
                    color="blue1"
                    onClick={handleDownload}
                    className="flex items-center gap-2 bg-light-blue1 text-light-neutral9"
                  >
                    <AtIcon
                      name="ant-design:download-outlined"
                      library="iconify"
                      color="neutral9"
                      colorSource="text-color"
                    />
                    <span>Descargar</span>
                  </AtButton>
                </div>
              )}
            </ModalBody>
          </ModalContent>
        </AtModal>
      )}
    </>
  );
};

export default MlFilePicker;
