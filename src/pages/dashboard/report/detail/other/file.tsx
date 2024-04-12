import { DocumentEditor } from "@onlyoffice/document-editor-react";
import { Modal } from "antd";
import file from "service/file";
import { FileInterface } from "service/file/types";
import { ActionComponentProps } from "types";
import { useEffect, useState } from "react";
import * as jose from "jose";
import { ReportPlanInterface } from "service/report/types";
type Props = ActionComponentProps<ReportPlanInterface> & {
  target?: FileInterface;
};

export const FileDetail = ({ target, detail, open, onCancel }: Props) => {
  const onDocumentReady = function () {
    console.log("Document is loaded");
  };

  console.log("detail", detail)

  //   console.log(config?.token, "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkb2N1bWVudCI6eyJmaWxlVHlwZSI6Inhsc3giLCJrZXkiOiJhcGl3aDk4NzViNjg4LTdhNWEtNDM4MS1hNHNkZmQ3LWY3MjI1ODQxZTQ2ZmZmZjUiLCJwZXJtaXNzaW9ucyI6eyJlZGl0Ijp0cnVlfSwidGl0bGUiOiJFeGFtcGxlIFRpdGxlIiwidXJsIjoiaHR0cDovLzEwMy40MS4xMTIuNzM6OTAwMC9pbWFnZS9jbHVrdzA3amYwMDAwNjQxMmFmZG5tNjU3Lnhsc3gifSwiZWRpdG9yQ29uZmlnIjp7ImNhbGxiYWNrVXJsIjoiaHR0cDovLzEwMy40MS4xMTIuNzM6OTAwMC9pbWFnZS9jbHVrdzA3amYwMDAwNjQxMmFmZG5tNjU3Lnhsc3gifSwiZG9jdW1lbnRUeXBlIjoieGxzeCJ9.JEg1VoUd28pSXazzgxvZc7UROCEvJoTN-Sy7APiFTz0");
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

  const config = {
    document: {
      fileType: "xlsx",
      key: detail?.document?.file_name || '',
      permissions: {
        edit: true,
      },
      title: "Тайлан",
      url: file.fileToUrl(detail?.document?.physical_path || ''),
    },
    token: detail?.only_office_token,
  }


  console.log("config", config)

  return (
    <Modal open={open} onCancel={onCancel} width={"100%"} footer={false}>
      <div className="h-screen">
        <DocumentEditor
          id="docxEditor"
          documentServerUrl="https://new.onlyoffice.fibo.mn"
          config={config}
          events_onDocumentReady={onDocumentReady}
          onLoadComponentError={onLoadComponentError}
          events_onError={(err: any) => console.log(err)}
        />
      </div>
    </Modal>
  );
};
