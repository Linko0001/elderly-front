import { Flex } from "antd";
import { UploadButton } from "components/index";
import { IModalForm } from "components/modal";
import { ActionComponentProps } from "types";

export const Update = ({
  open,
  onCancel,
  onFinish,
}: ActionComponentProps<any>) => {
  return (
    <IModalForm
      open={open}
      title="Худалдан авах ажиллагааны төлөвлөгөө"
      onRequest={async (values) => {
        return await Promise.resolve();
      }}
    >
      <Flex align="center" justify="space-between" gap={24} wrap="nowrap">
        <UploadButton name={"first"} className="w-full" />
        <UploadButton name={"second"} className="w-full" />
      </Flex>
    </IModalForm>
  );
};
