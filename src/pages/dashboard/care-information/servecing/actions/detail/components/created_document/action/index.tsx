import {
  ModalFormProps,
  ProFormDatePicker,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Avatar, Col, Row, notification } from "antd";
import { IModalForm } from "components/modal";
import { debounce } from "lodash";
import moment from "moment";
import { useEffect, useRef } from "react";
import careInformation from "service/care-information";
import requested from "service/requested";

interface SelectOption {
  value: number;
  label: React.ReactNode;
}

type PropsCancel = ModalFormProps & {
  onCancel: () => void;
  data?: number;
  onFinish?: () => void;
};

export const AddModal = ({
  onCancel,
  data,
  onFinish,
  ...rest
}: PropsCancel) => {
  const formRef = useRef<ProFormInstance>();

  const addDevRequest = useRequest(requested.cancelRequest, {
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

  const DPlist = useRequest(careInformation.getDPList, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const debouncedDPList = debounce((value) => {
    DPlist.run(data || 0);
  }, 1000);

  useEffect(() => {
    DPlist.run(data || 0);
  }, []);

  return (
    <IModalForm
      {...rest}
      title="Хөгжлийн төлөвлөгөө нэмэх"
      okText="Нэмэх"
      cancelText="Буцах"
      width={650}
      modalProps={{ onCancel: onCancel }}
      onSuccess={onFinish}
      formRef={formRef}
      open={!!data}
      // submitter={{
      //   render: ({ submit: cancelRequest }) => {
      //     return (
      //       <div className="flex justify-between w-full rounded-xl">
      //         <Button
      //           size="large"
      //           className="w-1/2 text-sm  items-center"
      //           onClick={() => onCancel && onCancel()}
      //         >
      //           <FaArrowLeft
      //             accentHeight={11.67}
      //             color="#344054"
      //             size={12}
      //             className="mx-2"
      //           />
      //           Буцах
      //         </Button>
      //         <Button
      //           size="large"
      //           className="w-1/2  bg-error-400 text-sm flex items-center justify-center"
      //           type="primary"
      //           onClick={cancelRequest}
      //         >
      //           <IoMdClose
      //             accentHeight={11.67}
      //             color="#fff"
      //             size={13}
      //             className="mx-2"
      //           />
      //           Цуцлах
      //         </Button>
      //       </div>
      //     );
      //   },
      // }}
      onRequest={async (values) => {
        if (!!data && (await addDevRequest.runAsync(data, { ...values }))) {
          return true;
        }
        return false;
      }}
    >
      <div>
        <Row gutter={[24, 24]}>
          <Col span={8}>
            <ProFormSelect
              name={"elderly_id"}
              label="Үйлчлүүлэгч"
              shouldUpdate
              fieldProps={{
                showSearch: true,
                loading: DPlist.loading,
                filterOption: false,
                onSearch: debouncedDPList,
                onChange: (value) => {
                  DPlist.run(data || 0);
                },
              }}
              required
              placeholder="Сонгох"
              options={DPlist?.data?.reduce<SelectOption[]>((acc, record) => {
                acc.push({
                  label: (
                    <div className="flex gap-2 items-center">
                      <span>{record.structure}</span>
                    </div>
                  ),
                  value: record.id,
                });
                return acc;
              }, [])}
            />
          </Col>
          <Col span={8}>
            <ProFormDatePicker
              fieldProps={{
                disabledDate: (current) => {
                  return current && current > moment().endOf("day");
                },
              }}
              name={"date"}
              label="Огноо"
              placeholder={"Огноо сонгох"}
            />
          </Col>
          <Col span={8}>
            <ProFormText
              name="service_name"
              placeholder="Давтамж"
              label={"Давтамж"}
              rules={[
                {
                  required: true,
                  message: "Заавал оруулна уу",
                },
              ]}
              // fieldProps={{
              //   <ProFormSelect/>
              // }}
            />
          </Col>
        </Row>
        <ProFormTextArea
          name="description"
          placeholder="Нэрийг бичнэ үү...."
          label={"Хийгдэх ажлын нэр"}
        />
      </div>
    </IModalForm>
  );
};
