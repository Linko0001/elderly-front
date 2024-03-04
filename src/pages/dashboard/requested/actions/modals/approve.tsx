import {
  ModalForm,
  ModalFormProps,
  ProFormInstance,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Checkbox, UploadFile, notification } from "antd";
import {
  SectionContainer,
  SectionField,
  UploadDraggerButton,
} from "components/index";
import { IModalForm } from "components/modal";
import { useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";
import file from "service/file";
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
  const upload = useRequest(file.upload, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const uploadMulti = useRequest(file.uploads, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });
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
        if (!!data) {
          if (
            values.three_way_contract &&
            values.three_way_contract.length > 0
          ) {
            values.three_way_contract = await upload
              .runAsync({
                file: values.three_way_contract[0].originFileObj,
              })
              .then((el: any) => el[0].id);
          }
          if (values.jewelry_registry && values.jewelry_registry.length > 0) {
            values.jewelry_registry = await uploadMulti
              .runAsync({
                names: values.jewelry_registry?.map(
                  (el: UploadFile) => el?.name
                ),
                files: values.jewelry_registry,
              })
              .then((el: any) => el.map((el: any) => el.id));
          }
          if (
            await approveRequest.runAsync(data.id, {
              ...values,
              three_way_contract: values.three_way_contract,
              jewelry_registry: values.jewelry_registry,
              status: 5,
            })
          ) {
            return true;
          }
        }
        return false;
      }}
    >
      <SectionContainer>
        <SectionField label="3 талт гэрээ">
          <UploadDraggerButton required={false} name={"three_way_contract"} />
        </SectionField>
        <SectionField label="Үйлчлүүлэгчийн үнэт эдлэлийн бүртгэл">
          <UploadDraggerButton required={false} name={"jewelry_registry"} />
        </SectionField>
      </SectionContainer>
      <Checkbox value="true">Дотоод дүрэм журамтай танилцсан эсэх</Checkbox>
    </ModalForm>
  );
};
