import { CloseOutlined } from "@ant-design/icons";
import {
  ModalForm,
  ModalFormProps,
  ProFormInstance,
  ProFormSwitch,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Checkbox, Typography, notification } from "antd";
import {
  SectionContainer,
  SectionField,
  UploadDraggerButton,
} from "components/index";
import { useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";

type PropsApprove = ModalFormProps & {
  onRequest?: (id: number, body: any) => Promise<any>;
  onDone?: () => void;
  uniqueKey?: number;
  onCancel: () => void;
  body?: any;
  remove?: boolean;
};

export const ApproveModal = ({
  onCancel,
  open,
  onRequest,
  onDone,
  uniqueKey,
  title,
  body,
  remove,
  ...rest
}: PropsApprove) => {
  const formRef = useRef<ProFormInstance>();
  const submit = useRequest(
    async () => onRequest && onRequest(uniqueKey ?? 0, body),
    {
      manual: true,
      onSuccess: () => {
        onDone && onDone();
        notification.success({
          message: "Амжилттай",
        });
      },
      onError: (err) =>
        notification.error({
          message: err.message,
        }),
    }
  );
  return (
    <ModalForm
      {...rest}
      modalProps={{
        onCancel,
        className: "max-w-lg custom-ant-modal-footer-remove rounded",
      }}
      className="p-5"
      width={550}
      onOpenChange={() => formRef.current?.resetFields()}
      formRef={formRef}
      open={open}
      title={
        <div className="flex items-center justify-between px-7 py-4">
          <div className="text-base text-gray-800 font-semibold">
            {"Үйлчлүүлэгчийг хүлээж авах"}
          </div>
        </div>
      }
      submitter={{
        render: ({ submit }) => {
          return (
            <div className="flex items-center justify-between w-full px-10 border-t border-solid border-b-0 border-l-0 border-r-0 border-gray-300 py-5">
              <Button
                size="large"
                className="w-1/2 text-sm  items-center"
                onClick={() => onCancel && onCancel()}
              >
                <FaArrowLeft
                  accentHeight={11.67}
                  color="#344054"
                  size={12}
                  className="mx-2"
                />
                Буцах
              </Button>
              <Button
                size="large"
                className="w-1/2 text-sm flex items-center justify-center"
                type="primary"
                onClick={submit}
              >
                <IoMdCheckmark color="#fff" size={13} className="mx-2" />
                Хүлээж авах
              </Button>
            </div>
          );
        },
      }}
      onFinish={async () => {
        if (await submit.runAsync()) {
          return true;
        }
        return false;
      }}
    >
      <SectionContainer>
        <SectionField label="3 талт гэрээ">
          <UploadDraggerButton required={false} name={"contractFiles"} />
        </SectionField>
        <SectionField label="Үйлчлүүлэгчийн үнэт эдлэлийн бүртгэл">
          <UploadDraggerButton required={false} name={"jewelryFiles"} />
        </SectionField>
      </SectionContainer>
      <Checkbox value="true">Дотоод дүрэм журамтай танилцсан эсэх</Checkbox>
    </ModalForm>
  );
};
