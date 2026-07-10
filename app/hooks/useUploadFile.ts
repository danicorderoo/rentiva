import React from "react";
import { DEMO_MODE } from "~/mocks";

// En modo demo no hay pipeline de subida: se simula latencia y se devuelve
// la URL de un documento placeholder.
const DEMO_UPLOAD_URL = "/images/demo-document.svg";

type FileGroup = Record<string, File[]>;

type UploadCallbacks = {
  onCompleted?: (results: { key: string; file: File; url: string }[]) => void;
  onError?: (error: Error) => void;
};

const useUploadFile = () => {
  const uploadURL = import.meta.env.VITE_API_UPLOAD_RGP;

  const [file, setFiles] = React.useState<FileGroup | null>(null);
  const [loading, setLoading] = React.useState<boolean>(false);

  const handleFileSelect = (key: string, file: File) => {
    if (!file) return;
    addFile({ [key]: [file] });
  };

  const addFile = (newFile: FileGroup) => {
    setFiles((prevFiles) => {
      if (prevFiles) {
        const updatedFiles: FileGroup = { ...prevFiles };
        for (const key in newFile) {
          if (updatedFiles[key]) {
            updatedFiles[key] = [...updatedFiles[key], ...newFile[key]];
          } else {
            updatedFiles[key] = newFile[key];
          }
        }
        return updatedFiles;
      } else {
        return newFile;
      }
    });
  };

  const addFiles = (newFiles: FileGroup[]) => {
    newFiles.forEach((newFile) => {
      addFile(newFile);
    });
  };

  const updateFile = (key: string, index: number, updatedFile: File) => {
    setFiles((prevFiles) => {
      if (prevFiles && prevFiles[key]) {
        const updatedFiles: FileGroup = { ...prevFiles };
        updatedFiles[key][index] = updatedFile;
        return updatedFiles;
      }
      return prevFiles;
    });
  };

  const removeFile = (key: string, index: number) => {
    setFiles((prevFiles) => {
      if (prevFiles && prevFiles[key]) {
        const updatedFiles: FileGroup = { ...prevFiles };
        updatedFiles[key] = updatedFiles[key].filter((_, i) => i !== index);
        return updatedFiles;
      }
      return prevFiles;
    });
  };

  const upload = async (
    callbacksOrFile?: UploadCallbacks | FileGroup,
    callbacks?: UploadCallbacks,
  ) => {
    // Determinar si el primer parámetro es callbacks o file
    let filesToUpload: FileGroup | null;
    let finalCallbacks: UploadCallbacks | undefined;

    if (
      callbacksOrFile &&
      ("onCompleted" in callbacksOrFile || "onError" in callbacksOrFile)
    ) {
      // El primer parámetro son callbacks
      filesToUpload = file;
      finalCallbacks = callbacksOrFile as UploadCallbacks;
    } else {
      // El primer parámetro es un file
      filesToUpload = (callbacksOrFile as FileGroup) || file;
      finalCallbacks = callbacks;
    }
    console.log(filesToUpload, "filesToUpload");

    if (!filesToUpload) return [];

    setLoading(true);

    try {
      // Crear un array de promesas para subir cada archivo individualmente
      const uploadPromises: Promise<{
        key: string;
        file: File;
        url: string;
      }>[] = [];

      for (const key in filesToUpload) {
        filesToUpload[key].forEach((f) => {
          if (DEMO_MODE) {
            uploadPromises.push(
              new Promise((resolve) =>
                setTimeout(
                  () => resolve({ key, file: f, url: DEMO_UPLOAD_URL }),
                  300 + Math.random() * 400,
                ),
              ),
            );
            return;
          }

          const formData = new FormData();
          formData.append("file", f);

          const uploadPromise = fetch(uploadURL, {
            method: "POST",
            body: formData,
          })
            .then((response) => {
              if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
              }
              return response.json();
            })
            .then((data) => {
              console.log("Respuesta del servidor:", data);

              // Manejar la nueva estructura de respuesta
              let fileUrl = "";

              if (data.success && data.documents && data.documents.file) {
                // Nueva estructura: {"success": true, "documents": {"file": "url"}}
                fileUrl = data.documents.file;
              } else if (data.url) {
                // Estructura antigua: {"url": "..."}
                fileUrl = data.url;
              } else if (data.fileUrl) {
                // Otra posible estructura: {"fileUrl": "..."}
                fileUrl = data.fileUrl;
              } else if (data.path) {
                // Otra posible estructura: {"path": "..."}
                fileUrl = data.path;
              }

              console.log("URL extraída:", fileUrl);

              return {
                key,
                file: f,
                url: fileUrl,
              };
            });

          uploadPromises.push(uploadPromise);
        });
      }

      // Ejecutar todas las subidas en paralelo
      const results = await Promise.all(uploadPromises);
      setLoading(false);
      finalCallbacks?.onCompleted?.(results);

      return results;
    } catch (error) {
      setLoading(false);
      const err = error instanceof Error ? error : new Error(String(error));
      finalCallbacks?.onError?.(err);
      throw err;
    }
  };

  const getUploadedUrls = (
    uploadResults: { key: string; file: File; url: string }[],
  ) => {
    const urlsByKey: Record<string, string[]> = {};

    uploadResults.forEach((result) => {
      if (!urlsByKey[result.key]) {
        urlsByKey[result.key] = [];
      }
      urlsByKey[result.key].push(result.url);
    });

    return urlsByKey;
  };

  return {
    file,
    addFile,
    handleFileSelect,
    addFiles,
    removeFile,
    updateFile,
    upload,
    getUploadedUrls,
    loadingUpload: loading,
  };
};

export default useUploadFile;
