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
        config={{
          document: {
            fileType: "xlsx",
            key: "apiwh9875b688-7a5a-4381-a4sdfd7-f7225841e46ffff5df",
            permissions: {
              edit: true,
            },
            title: "Example Title",
            url: "http://103.41.112.73:9000/images/clul0mg0d000001p2c1mla3al.xlsx",
          },
          token:
            "eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJkb2N1bWVudCI6eyJmaWxlVHlwZSI6Inhsc3giLCJrZXkiOiJhcGl3aDk4NzViNjg4LTdhNWEtNDM4MS1hNHNkZmQ3LWY3MjI1ODQxZTQ2ZmZmZjVkZiIsInBlcm1pc3Npb25zIjp7ImVkaXQiOnRydWV9LCJ0aXRsZSI6IkV4YW1wbGUgVGl0bGUiLCJ1cmwiOiJodHRwOi8vMTAzLjQxLjExMi43Mzo5MDAwL2ltYWdlcy9jbHVsMG1nMGQwMDAwMDFwMmMxbWxhM2FsLnhsc3gifX0.pRayLfRIq6t681QW0q3NKs9PwXpe6aU26O62HFO1w6w",
        }}
        events_onDocumentReady={onDocumentReady}
        onLoadComponentError={onLoadComponentError}
        events_onError={(err: any) => console.log(err)}
      />
    </div>
  );
};
