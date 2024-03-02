import {
  ModalForm,
  ModalFormProps,
  ProFormInstance,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Checkbox, notification } from "antd";
import {
  SectionContainer,
  SectionField,
  UploadDraggerButton,
} from "components/index";
import { useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";
import requested from "service/requested";
import { RequestItem } from "service/requested/types";

type PropsApprove = ModalFormProps & {
  onCancel: () => void;
  data?: RequestItem;
  onFinish?: () => void;
};

export const ApproveModal = ({
  onCancel,
  data,
  onFinish,
  ...rest
}: PropsApprove) => {
  const formRef = useRef<ProFormInstance>();
  const approveRequest = useRequest(requested.approveRequest, {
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
      width={550}
      onOpenChange={() => formRef.current?.resetFields()}
      formRef={formRef}
      open={!!data}
      title={
        <div className="flex items-center justify-between px-7 py-4">
          <div className="text-base text-gray-800 font-semibold">
            {"Үйлчлүүлэгчийг хүлээж авах"}
          </div>
        </div>
      }
      submitter={{
        render: ({ submit: approveRequest }) => {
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
                onClick={approveRequest}
              >
                <IoMdCheckmark color="#fff" size={13} className="mx-2" />
                Хүлээж авах
              </Button>
            </div>
          );
        },
      }}
      onFinish={async (values) => {
        if (
          !!data &&
          (await approveRequest.runAsync(data.id, { ...values, status: 5 }))
        ) {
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
