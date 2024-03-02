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
import requested from "service/requested";
import { RequestItem } from "service/requested/types";

type PropsWait = ModalFormProps & {
  onCancel: () => void;
  data?: RequestItem;
  onFinish?: () => void;
};

export const WaitModal = ({ onCancel, data, onFinish, ...rest }: PropsWait) => {
  const formRef = useRef<ProFormInstance>();
  const waitRequest = useRequest(requested.waitRequest, {
    manual: true,
    onSuccess: () => {
      notification.success({
        message: "Амжилттай",
      }),
        onFinish && onFinish();
    },

    onError: (err) => {
      notification.error({
        message: err.message,
      }),
        onFinish && onFinish();
    },
  });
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
      open={!!data}
      submitter={{
        render: ({ submit: waitRequest }) => {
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
                onClick={waitRequest}
              >
                <IoMdCheckmark color="#fff" size={13} className="mx-2" />
                Хүлээлэгт оруулах
              </Button>
            </div>
          );
        },
      }}
      onFinish={async () => {
        if (!!data && (await waitRequest.runAsync(data.id, { status: 4 }))) {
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
