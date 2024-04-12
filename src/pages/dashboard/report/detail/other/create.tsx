import { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Flex, message } from "antd";
import { UploadButton } from "components/index";
import { IModalForm } from "components/modal";
import { useEffect, useRef } from "react";
import file from "service/file";
import report from "service/report";
import {
  ReportHalfYearInterface,
  ReportMonthlyInterface,
} from "service/report/types";
import { ActionComponentProps } from "types";

export const Create = ({
  open,
  onCancel,
  onFinish,
  detail,
}: ActionComponentProps<ReportMonthlyInterface | ReportHalfYearInterface>) => {
  const formRef = useRef<ProFormInstance>();
  const upload = useRequest(file.upload, {
    manual: true,
    onError: (err) => message.error(err.message),
  });

  useEffect(() => {
    formRef.current?.resetFields();
  }, [open]);

  return (
    <IModalForm
      open={open}
      modalProps={{ onCancel }}
      okText="Үүсгэх"
      formRef={formRef}
      title="Худалдан авах ажиллагааны төлөвлөгөө"
      onSuccess={() => {
        onFinish?.();
        message.success("Амжилттай үүсгэлээ");
        return;
      }}
      onRequest={async (values) => {
        if (values.excel_file?.length > 0) {
          const uploadedFile = await upload.runAsync({
            file: values.excel_file[0].originFileObj,
          });
          values.excel_file_id = uploadedFile?.[0]?.id;
        }

        if (values.pdf_file?.length > 0) {
          const uploadedFile = await upload.runAsync({
            file: values.pdf_file[0].originFileObj,
          });
          values.pdf_file_id = uploadedFile?.[0]?.id;
        }
        values.report_id = detail?.report_id || 0;
        return await report.create(values);
      }}
    >
      <Flex align="start" gap={24} wrap="nowrap" className=" my-[32px]">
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
