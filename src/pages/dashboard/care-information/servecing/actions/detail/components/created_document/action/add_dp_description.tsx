import { UserOutlined } from "@ant-design/icons";
import ProForm, {
  ModalForm,
  ModalFormProps,
  ProFormDatePicker,
  ProFormDigit,
  ProFormInstance,
  ProFormSelect,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Avatar, Button, Col, Row, notification } from "antd";
import { IModalForm } from "components/modal";
import { DevelopmentPlanOption } from "config";
import { debounce } from "lodash";
import moment from "moment";
import { useEffect, useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoMdAddCircleOutline } from "react-icons/io";
import careInformation from "service/care-information";
import file from "service/file";

interface SelectOption {
  value: number;
  label: React.ReactNode;
}

type PropsCancel = ModalFormProps & {
  onCancel: () => void;
  data?: number;
  onFinish?: () => void;
};

export const AddDPDescriptionModal = ({
  onCancel,
  data,
  onFinish,
  ...rest
}: PropsCancel) => {
  const formRef = useRef<ProFormInstance>();

  const onSubmit = useRequest(careInformation.createDPDetail, {
    manual: true,
    onSuccess: () => {
      onFinish && onFinish();
    },
    onError: (err) => {
      notification.error({
        message: err.message,
      }),
        onFinish && onFinish();
    },
  });

  const dpDetailList = useRequest(careInformation.getDPDetailList, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const run = () => {
    dpDetailList.run(data ?? 0);
  };

  useEffect(() => {
    run();
  }, []);

  console.log("dpDetailList", dpDetailList.data);

  return (
    <ModalForm
      {...rest}
      title="Биеийн байдалд тохирсон дасгал хөдөлгөөнд тогтмол хийх"
      width={850}
      modalProps={{
        onCancel,
        className: "rounded ",
      }}
      submitter={false}
      labelAlign="left"
      layout="vertical"
      formRef={formRef}
      open={!!data}
      onOpenChange={() => formRef.current?.resetFields()}
    >
      <>
        <div className="grid grid-cols-2 mt-4">
          <div className="col-span-1 flex flex-col gap-2">
            <p className="text-gray-600 text-base">
              Давтамж: <span className="font-bold"> Сард 3 удаа</span>
            </p>
            <p className="text-gray-600 text-base">
              Үргэлжлэх хугацаа: <span className="font-bold"> 2022/02/01</span>
            </p>
          </div>
          <div className="col-span-1 flex flex-col gap-2">
            <p className="text-gray-600 text-base">
              Хариуцах ажилтан: <span className="font-bold"> Баттулга</span>
            </p>
            <p className="text-gray-600 text-base">
              Төлөв: <span className="font-bold"> Хийгдэж байгаа</span>
            </p>
          </div>
        </div>
        <div className="bg-[#F5F8F8] p-5 mt-5 rounded-lg">
          <div className="bg-white p-5 rounded-lg">
            <div className="flex gap-2 items-center">
              <Avatar
                shape="circle"
                size={30}
                icon={<UserOutlined rev={undefined} />}
                className="flex items-center"
                //   src={file.fileToUrl(
                //     item?.created_employee?.profile?.physical_path || "AS"
                //   )}
              />
              <div className="flex flex-col m-0 p-0 ">
                <p className="m-0 p-0 text-sm font-semibold">Б.Хулан</p>
                <p className="m-0 p-0 text-xs font-normal">
                  {/* {dayjs(item?.deadline).format("YYYY-MM-DD HH:mm")} */}
                  2023-02-11
                </p>
              </div>
            </div>
            <p className="text-sm font-medium text-gray-700 mt-4">
              Биеийн байдалд тохирсон дасгал хөдөлгөөнд тогтмол оролцдог
            </p>
          </div>
        </div>
        <div className="mt-4 bg-[#F5F8F8] p-5 rounded-lg">
          <ProForm
            formRef={formRef}
            submitter={{
              render: ({ submit: onSubmit }) => {
                return (
                  <>
                    <div className="flex justify-end w-full rounded-xl gap-2">
                      <Button
                        size="middle"
                        className="text-sm  items-center"
                        icon={<FaArrowLeft size={12} />}
                        onClick={() => onCancel && onCancel()}
                      >
                        Болих
                      </Button>
                      <Button
                        size="middle"
                        className="text-sm flex items-center gap-2 justify-center"
                        type="primary"
                        onClick={onSubmit}
                      >
                        <IoMdAddCircleOutline size={18} />
                        Бүртгэх
                      </Button>
                    </div>
                  </>
                );
              },
            }}
            onFinish={async (values) => {
              if (!!values) {
                onSubmit.runAsync({
                  ...values,
                  dp_id: data,
                });
              }
            }}
          >
            <ProFormTextArea
              name="description"
              placeholder="Дэлгэрэнгүй оруулна уу..."
              label={"Тайлбар"}
            />
          </ProForm>
        </div>
      </>
    </ModalForm>
  );
};
