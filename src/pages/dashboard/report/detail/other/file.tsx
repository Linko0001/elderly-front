import { DocumentEditor } from "@onlyoffice/document-editor-react";
import { Modal } from "antd";
import file from "service/file";
import { FileInterface } from "service/file/types";
import { ActionComponentProps } from "types";
import { useEffect, useState } from "react";
import * as jose from "jose";
type Props = ActionComponentProps<FileInterface> & {
  target?: FileInterface;
};

export const FileDetail = ({ target, detail, open, onCancel }: Props) => {
  const onDocumentReady = function () {
    console.log("Document is loaded");
  };

  const [config, setConfig] = useState({});

  //   const dt = JSON.stringify({
  //     document: {
  //       fileType: "xlsx",
  //       key: "apiwh9875b688-7a5a-4381-a4d7-f7225841e46ffff5",
  //       permissions: {
  //         edit: true,
  //       },
  //       title: "Example Title",
  //       url: `${file.fileToUrl(detail?.physical_path || "")}`,
  //     },
  //     editorConfig: {
  //       callbackUrl: `${file.fileToUrl(detail?.physical_path || "")}`,
  //     },
  //     documentType: "excel",
  //   });

  //   useEffect(() => {
  //     (async () => {
  //       if (detail && open) {
  //         const dt = {
  //           document: {
  //             fileType: "xlsx",
  //             key: "apiwh9875b688-7a5a-4381-a4d7-f7225841e46ffff523",
  //             permissions: {
  //               edit: true,
  //             },
  //             title: "Example Title",
  //             url: `${file.fileToUrl(detail?.physical_path || "")}`,
  //           },
  //           editorConfig: {
  //             callbackUrl: `${file.fileToUrl(detail?.physical_path || "")}`,
  //           },
  //           documentType: "word",
  //           token: "",
  //         };
  //         const token = await new jose.SignJWT(dt)
  //           .setProtectedHeader({ alg: "HS256" })
  //           .sign({ type: "XVbmj1jxXk0C4z1aIWoi16FuDJSk9VuH" });
  //         setConfig({ ...dt, token });
  //       }
  //     })();
  //   }, [open]);

  //   console.log(config?.token, "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkb2N1bWVudCI6eyJmaWxlVHlwZSI6Inhsc3giLCJrZXkiOiJhcGl3aDk4NzViNjg4LTdhNWEtNDM4MS1hNHNkZmQ3LWY3MjI1ODQxZTQ2ZmZmZjUiLCJwZXJtaXNzaW9ucyI6eyJlZGl0Ijp0cnVlfSwidGl0bGUiOiJFeGFtcGxlIFRpdGxlIiwidXJsIjoiaHR0cDovLzEwMy40MS4xMTIuNzM6OTAwMC9pbWFnZS9jbHVrdzA3amYwMDAwNjQxMmFmZG5tNjU3Lnhsc3gifSwiZWRpdG9yQ29uZmlnIjp7ImNhbGxiYWNrVXJsIjoiaHR0cDovLzEwMy40MS4xMTIuNzM6OTAwMC9pbWFnZS9jbHVrdzA3amYwMDAwNjQxMmFmZG5tNjU3Lnhsc3gifSwiZG9jdW1lbnRUeXBlIjoieGxzeCJ9.JEg1VoUd28pSXazzgxvZc7UROCEvJoTN-Sy7APiFTz0");

  console.log(file.fileToUrl(detail?.physical_path || ""));
  const onLoadComponentError = function (
    errorCode: unknown,
    errorDescription: unknown
  ) {
    console.log(errorDescription);

    switch (errorCode) {
      case -1: // Unknown error loading component
        console.log(errorDescription);
        break;

      case -2: // Error load DocsAPI from http://documentserver/
        console.log(errorDescription);
        break;

      case -3: // DocsAPI is not defined
        console.log(errorDescription);
        break;
    }
  };

  console.log(detail?.physical_path);
  return (
    <Modal open={open} onCancel={onCancel} width={"100%"} footer={false}>
      <div className="h-[500px]">
        <DocumentEditor
          id="docxEditor"
          documentServerUrl="https://new.onlyoffice.fibo.mn"
          config={{
            document: {
              fileType: "xlsx",
              key: "apiwh9875b688-7a5a-4381-a4sdfd7-f7225841e46ffff5",
              permissions: {
                edit: true,
              },
              title: "Example Title",
              url: "http://103.41.112.73:9000/images/clukw07jf00006412afdnm657.xlsx",
            },
            token:
              "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkb2N1bWVudCI6eyJmaWxlVHlwZSI6Inhsc3giLCJrZXkiOiJhcGl3aDk4NzViNjg4LTdhNWEtNDM4MS1hNHNkZmQ3LWY3MjI1ODQxZTQ2ZmZmZjUiLCJwZXJtaXNzaW9ucyI6eyJlZGl0Ijp0cnVlfSwidGl0bGUiOiJFeGFtcGxlIFRpdGxlIiwidXJsIjoiaHR0cDovLzEwMy40MS4xMTIuNzM6OTAwMC9pbWFnZXMvY2x1a3cwN2pmMDAwMDY0MTJhZmRubTY1Ny54bHN4In19.AIBiEWjfH-ZrUtv4PcGz_u61NEtm4D5fde92Bo1WJVM",
          }}
          events_onDocumentReady={onDocumentReady}
          onLoadComponentError={onLoadComponentError}
          events_onError={(err: any) => console.log(err)}
        />
      </div>
    </Modal>
  );
};
