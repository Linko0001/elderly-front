import { Flex } from "antd";
import { UploadButton } from "components/index";
import { IModalForm } from "components/modal";
import { ActionComponentProps } from "types";

export const Create = ({
  open,
  onCancel,
  onFinish,
}: ActionComponentProps<any>) => {
  return (
    <IModalForm
      open={open}
      modalProps={{ onCancel }}
      okText="Үүсгэх"
      title="Худалдан авах ажиллагааны төлөвлөгөө"
    >
      <Flex align="center" gap={24} wrap="nowrap" className=" my-[32px]">
        <UploadButton
          name={"first"}
          wrapperClassName="w-1/2"
          label="Хавсралт файл(PDF файл заавал хавсаргана уу)"
        />
        <UploadButton
          name={"second"}
          wrapperClassName="w-1/2"
          label="Хавсралт файл(PDF файл заавал хавсаргана уу)"
        />
      </Flex>
    </IModalForm>
  );
};
