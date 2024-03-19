import {
  ModalForm,
  ModalFormProps,
  ProFormInstance,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, notification } from "antd";
import { useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoMdAddCircleOutline, IoMdClose } from "react-icons/io";
import { ElderlyList } from "service/care-information/types";
import requested from "service/requested";
import { Info } from "./parts/info";

type PropsCancel = ModalFormProps & {
  onCancel: () => void;
  data?: ElderlyList;
  onFinish?: () => void;
};
export const TransictionAction = ({
  onCancel,
  data,
  onFinish,
  ...rest
}: PropsCancel) => {
  const formRef = useRef<ProFormInstance>();
  const cancelRequest = useRequest(requested.cancelRequest, {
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
        className: "rounded ",
      }}
      labelAlign="left"
      layout="vertical"
      width={1000}
      title="Шилжилт хөдөлгөөн бүртгэх"
      onOpenChange={() => formRef.current?.resetFields()}
      formRef={formRef}
      open={!!data}
      submitter={{
        render: ({ submit: cancelRequest }) => {
          return (
            <div className="flex justify-between w-full rounded-xl">
              <Button
                size="large"
                className="w-1/2 text-sm  items-center"
                icon={<FaArrowLeft size={12} />}
                onClick={() => onCancel && onCancel()}
              >
                Болих
              </Button>
              <Button
                size="large"
                className="w-1/2 text-sm flex items-center gap-2 justify-center"
                type="primary"
                onClick={cancelRequest}
              >
                <IoMdAddCircleOutline size={18} />
                Бүртгэх
              </Button>
            </div>
          );
        },
      }}
      onFinish={async (values) => {
        if (
          !!data &&
          (await cancelRequest.runAsync(data.id, { ...values, status: 7 }))
        ) {
          return true;
        }
        return false;
      }}
    >
      <div className="bg-white rounded my-3">
        <Info />
      </div>
    </ModalForm>
  );
};
