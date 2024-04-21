import { DocumentEditor } from "@onlyoffice/document-editor-react";
import { FileRecord } from "service/file/types";

type Props = {
  document?: FileRecord;
};

export const DocumentOnlyOffice = ({ document }: Props) => {
  const onDocumentReady = function () {
    console.log("Document is loaded");
  };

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
  return (
    <div className="h-screen">
      <DocumentEditor
        id="docxEditor"
        documentServerUrl="https://new.onlyoffice.fibo.mn"
        events_onDocumentStateChange={(data: any) => {
          console.log(data, "SDFSDF");
        }}
        events_onRequestSaveAs={(data: any) => {
          console.log(data, "SDF");
        }}
        events_onInfo={(data: any) => {
          console.log(data, "INFO");
        }}
        config={{
          document: {
            fileType: "xlsx",
            key: "23423423423234-asdffff",
            permissions: {
              edit: true,
            },
            title: "Example Title",
            url: "http://103.41.112.73:9000/images/clul0mg0d000001p2c1mla3al.xlsx",
          },
          editorConfig: {
            callbackUrl:
              "http://103.41.112.73:8082/api/v1/public/only_office/save",
          },
          token:
            "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJkb2N1bWVudCI6eyJmaWxlVHlwZSI6Inhsc3giLCJrZXkiOiIyMzQyMzQyMzQyMzIzNC1hc2RmZmZmIiwicGVybWlzc2lvbnMiOnsiZWRpdCI6dHJ1ZX0sInRpdGxlIjoiRXhhbXBsZSBUaXRsZSIsInVybCI6Imh0dHA6Ly8xMDMuNDEuMTEyLjczOjkwMDAvaW1hZ2VzL2NsdWwwbWcwZDAwMDAwMXAyYzFtbGEzYWwueGxzeCJ9LCJlZGl0b3JDb25maWciOnsiY2FsbGJhY2tVcmwiOiJodHRwOi8vMTAzLjQxLjExMi43Mzo4MDgyL2FwaS92MS9wdWJsaWMvb25seV9vZmZpY2Uvc2F2ZSJ9fQ.lBV3T1rcfnHzcK_QqPFdNl9HRjKo_Noypv3L85lF1pI",
        }}
        events_onDocumentReady={onDocumentReady}
        onLoadComponentError={onLoadComponentError}
        events_onError={(err: any) => console.log(err)}
      />
    </div>
  );
};
