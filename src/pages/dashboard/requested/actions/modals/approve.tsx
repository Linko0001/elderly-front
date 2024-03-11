import {
  ModalForm,
  ModalFormProps,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Checkbox, Col, Row, UploadFile, notification } from "antd";
import { SectionContainer, SectionField, UploadButton } from "components/index";
import { IProFormSelect } from "components/select";
import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";
import dayjs from "dayjs";
import moment from "moment";
import { useRef } from "react";
import { FaArrowLeft } from "react-icons/fa";
import { IoMdCheckmark } from "react-icons/io";
import Address from "service/address";
import file from "service/file";
import requested from "service/requested";
import { RequestItem } from "service/requested/types";
import workers from "service/workers";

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
  const city = useRequest(Address.city, {
    manual: true,
  });
  const district = useRequest(Address.district, {
    manual: true,
  });
  const khoroo = useRequest(Address.khoroo, {
    manual: true,
  });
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
        className: "custom-ant-modal-footer-remove rounded",
      }}
      className="px-4 py-1 pb-3"
      // width={750}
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
            values.three_way_contract = await uploadMulti
              .runAsync({
                names: values.jewelry_registry?.map(
                  (el: UploadFile) => el?.name
                ),
                files: values.jewelry_registry,
              })
              .then((el: any) => el.map((el: any) => el.id));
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
            values.social_worker_situational &&
            values.social_worker_situational.length > 0
          ) {
            values.social_worker_situational = await uploadMulti
              .runAsync({
                names: values.social_worker_situational?.map(
                  (el: UploadFile) => el?.name
                ),
                files: values.social_worker_situational,
              })
              .then((el: any) => el.map((el: any) => el.id));
          }
          if (
            await approveRequest.runAsync(data.id, {
              ...values,
              three_way_contract: values.three_way_contract,
              jewelry_registry: values.jewelry_registry,
              received_date: moment(values.received_date).toDate(),
              social_worker_situational: values.social_worker_situational,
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
        <div className="bg-white rounded p-4 px-6">
          <SectionContainer label="Нүхэн жорлон">
            <IProFormSelect
              label="Хүлээж авсан"
              fieldNameForLabel="last_name"
              name="received_employees"
              request={workers.getWorkers}
              placeholder={"Select Service"}
              renderItem={(record: any) => ({
                key: record?.id,
                label: (
                  <div className="flex items-center gap-2">
                    {record?.last_name.substring(0, 1)}.{record.first_name}
                  </div>
                ),
              })}
            />

            <ProFormDatePicker
              name={"received_date"}
              label="Хүлээж авсан огноо"
              // rules={FORM_ITEM_RULE()}
              placeholder={"Огноо сонгох"}
            />

            <Row gutter={[24, 24]}>
              <Col span={12}>
                <UploadButton
                  required={false}
                  name={"three_way_contract"}
                  label="3 талт гэрээ"
                />
              </Col>
              <Col span={12}>
                <UploadButton
                  required={false}
                  name={"jewelry_registry"}
                  label="Үйлчлүүлэгчийн үнэт эдлэлийн бүртгэл"
                />
              </Col>
            </Row>
            <Row gutter={[24, 24]}>
              <Col span={24}>
                <UploadButton
                  required={false}
                  name={"social_worker_situational"}
                  label="Нийгмийн ажилтны нөхцөл байдлын үнэлгээний хуудас"
                  // itemRender={items => (
                  //   retirm
                  // )}
                />
              </Col>
            </Row>
            <ProFormCheckbox
              className="mb-3"
              name="is_see_internal_regulations"
            >
              Дотоод дүрэм журамтай танилцсан эсэх
            </ProFormCheckbox>
            <ProFormText
              name={"received_document_items"}
              // rules={FORM_ITEM_RULE()}
              label="Биетээр хүлээлгэж өгсөн бичиг баримт"
              placeholder="Сонгох"
              // className="custom-antd-selecter"
            />
            <SectionContainer label="Хүлээлгэж өгсөн">
              <Row gutter={[24, 24]}>
                <Col span={8}>
                  <ProFormSelect
                    name={["delivered_person", "city_id"]}
                    // rules={FORM_ITEM_RULE()}
                    label="Аймаг / Нийслэл"
                    onChange={(val) => {
                      district.run(val);
                    }}
                    request={async () => {
                      const data = await city.runAsync();
                      return data?.map((item: any) => {
                        return {
                          label: item.name,
                          value: item.id,
                        };
                      });
                    }}
                  />
                </Col>
                <Col span={8} className="w-full">
                  <ProFormSelect
                    name={["delivered_person", "district_id"]}
                    // rules={FORM_ITEM_RULE()}
                    label="Сум / Дүүрэг"
                    onChange={(value) => {
                      khoroo.run(value);
                    }}
                    options={district.data?.map((item: any) => {
                      return {
                        label: item?.name,
                        value: item?.id,
                      };
                    })}
                  />
                </Col>
                <Col span={8} className="w-full">
                  <ProFormSelect
                    name={["delivered_person", "khoroo_id"]}
                    // rules={FORM_ITEM_RULE()}
                    label="Баг / Хороо"
                    placeholder="Баг / Хороо"
                    options={khoroo?.data?.map((item: any) => {
                      return {
                        label: item?.name,
                        value: item?.id,
                      };
                    })}
                  />
                </Col>
              </Row>
              <Row gutter={[24, 24]}>
                <Col span={8}>
                  <ProFormText
                    name={["delivered_person", "first_name"]}
                    placeholder={"Нэр оруулна уу"}
                    label={"Нэр"}
                    // rules={FORM_ITEM_RULE()}
                  />
                </Col>
                <Col span={8} className="w-full">
                  <ProFormText
                    name={["delivered_person", "position"]}
                    placeholder={"Албан тушаал"}
                    label={"Албан тушаал"}
                    // rules={FORM_ITEM_RULE()}
                  />
                </Col>
                <Col span={8} className="w-full">
                  <ProFormText
                    name={["delivered_person", "phone_number"]}
                    placeholder={"94112725"}
                    label={"Холбоо барих утасны дугаар"}
                    rules={
                      (FORM_ITEM_RULE(),
                      [
                        {
                          pattern: /^[1-9]{1}[0-9]{7}$/g,
                          message: "Энэ талбар утасны дугаар байх ёстой",
                        },
                      ])
                    }
                  />
                </Col>
              </Row>
            </SectionContainer>
          </SectionContainer>
        </div>
      </SectionContainer>
    </ModalForm>
  );
};
