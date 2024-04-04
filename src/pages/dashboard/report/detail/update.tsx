import { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Flex, message } from "antd";
import { UploadButton } from "components/index";
import { IModalForm } from "components/modal";
import { useEffect, useRef } from "react";
import file from "service/file";
import report from "service/report";
import {
  ReportHalfYearBaseInterface,
  ReportMonthBaseInterface,
} from "service/report/types";
import { ActionComponentProps } from "types";
import { convertFileToUploadFile } from "utils/index";

export const Update = ({
  open,
  onCancel,
  onFinish,
  detail,
}: ActionComponentProps<
  ReportMonthBaseInterface | ReportHalfYearBaseInterface
>) => {
  const formRef = useRef<ProFormInstance>();

  const upload = useRequest(file.upload, {
    manual: true,
    onError: (err) => message.error(err.message),
  });

  useEffect(() => {
    formRef.current?.resetFields();
    if (detail) {
      formRef.current?.setFieldsValue({
        excel_file: convertFileToUploadFile(detail.report_excel?.physical_path),
        pdf_file: convertFileToUploadFile(detail.report_pdf?.physical_path),
      });
    }
  }, [open]);

  return (
    <IModalForm
      open={open}
      title="Худалдан авах ажиллагааны төлөвлөгөө"
      onRequest={async (values) => {
        if (values.excel_file?.length > 0 && !values.excel_file[0].isBefore) {
          const uploadedFile = await upload.runAsync({
            file: values.excel_file[0].originFileObj,
          });
          values.excel_file_id = uploadedFile?.[0]?.id;
        }
        if (values.pdf_file?.length > 0 && !values.pdf_file[0].isBefore) {
          const uploadedFile = await upload.runAsync({
            file: values.pdf_file[0].originFileObj,
          });
          values.pdf_file_id = uploadedFile?.[0].id;
        }
        return await report.update(detail?.id || 0, values);
      }}
      modalProps={{
        onCancel,
      }}
    >
      <Flex align="center" justify="space-between" gap={24} wrap="nowrap">
        <UploadButton
          name={"pdf_file"}
          wrapperClassName="w-1/2"
          label="Хавсралт файл(PDF файл заавал хавсаргана уу)"
        />
        <UploadButton
          name={"excel_file"}
          wrapperClassName="w-1/2"
          label="Хавсралт файл(Excel файл заавал хавсаргана уу)"
        />
      </Flex>
    </IModalForm>
  );
};
