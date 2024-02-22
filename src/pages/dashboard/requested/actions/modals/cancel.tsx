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
import { IoMdClose } from "react-icons/io";

type PropsCancel = ModalFormProps & {
  onRequest?: (id: number, body: any) => Promise<any>;
  onDone?: () => void;
  uniqueKey?: number;
  onCancel: () => void;
  body?: any;
  remove?: boolean;
};

export const CancelModal = ({
  onCancel,
  open,
  onRequest,
  onDone,
  uniqueKey,
  title,
  body,
  remove,
  ...rest
}: PropsCancel) => {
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
      className="p-5 pt-4"
      labelAlign="left"
      layout="vertical"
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
                className="w-1/2  bg-error-400 text-sm flex items-center justify-center"
                type="primary"
                onClick={submit}
              >
                <IoMdClose
                  accentHeight={11.67}
                  color="#fff"
                  size={13}
                  className="mx-2"
                />
                Татгалзах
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
      <SectionContainer label="Татгалзах шалтгаан">
        <ProFormTextArea
          name="reason"
          placeholder="Шалтгаан дэлгэрэнгүй"
          label={"Татгалзсан мэдээллийг шалтгааны хамт нэгдсэн санруу явуулна."}
        />
      </SectionContainer>
    </ModalForm>
  );
};
