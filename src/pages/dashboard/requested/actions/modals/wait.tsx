import {
  ModalForm,
  ModalFormProps,
  ProFormInstance,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Typography, notification } from "antd";
import { SectionContainer } from "components/index";
import { useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";

type PropsWait = ModalFormProps & {
  onRequest?: (id: number, body: any) => Promise<any>;
  onDone?: () => void;
  uniqueKey?: number;
  onCancel: () => void;
  body?: any;
  remove?: boolean;
};

export const WaitModal = ({
  onCancel,
  open,
  onRequest,
  onDone,
  uniqueKey,
  title,
  body,
  remove,
  ...rest
}: PropsWait) => {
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
      width={450}
      onOpenChange={() => formRef.current?.resetFields()}
      formRef={formRef}
      open={open}
      submitter={{
        render: ({ submit }) => {
          return (
            <div className="flex  justify-between  w-full px-6  pb-6 rounded-xl">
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
                className="w-1/2  bg-[#F79009] text-sm flex items-center justify-center"
                type="primary"
                onClick={submit}
              >
                <IoMdCheckmark color="#fff" size={13} className="mx-2" />
                Хүлээлэгт оруулах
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
      <SectionContainer label="Үйлчлүүлэгчийг хүлээлэгт оруулах?">
        <p className="text-sm font-normal text-[#475467]">
          Үйлчлүүлэгчийг хүлээн авсан тохиолдолд уг мэдээллийг нэгдсэн санруу
          явуулна.
        </p>
      </SectionContainer>
    </ModalForm>
  );
};
