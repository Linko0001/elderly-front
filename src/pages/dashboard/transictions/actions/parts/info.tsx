import { UserOutlined } from "@ant-design/icons";
import ProForm, {
  FormListActionType,
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Avatar, Col, Row, notification } from "antd";
import { SectionContainer, UploadButton } from "components/index";
import { FORM_ITEM_RULE, workersGenderArray } from "config";
import { debounce } from "lodash";
import { useEffect, useRef, useState } from "react";
import Address from "service/address";
import careInformation from "service/care-information";
import file from "service/file";

interface SelectOption {
  value: number;
  label: React.ReactNode;
}

export const Info = ({}) => {
  const city = useRequest(Address.city, {
    manual: true,
  });

  const district = useRequest(Address.district, {
    manual: true,
  });

  const khoroo = useRequest(Address.khoroo, {
    manual: true,
  });

  const elderies = useRequest(careInformation.getElderlyList, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    elderies.run({ current: 1, pageSize: 20, status: 6 });
  }, []);

  const debouncedSearch = debounce((value) => {
    elderies.run({
      current: 1,
      pageSize: 20,
      status: 6,
      query: value,
    });
  }, 1000);

  return (
    <>
      <SectionContainer>
        <ProForm.Item noStyle shouldUpdate>
          {(form) => {
            return (
              <ProFormSelect
                name={"elderly_id"}
                label="Үйлчлүүлэгч"
                fieldProps={{
                  showSearch: true,
                  loading: elderies.loading,
                  filterOption: false,
                  onSearch: debouncedSearch,
                }}
                placeholder="Сонгох"
                options={elderies?.data?.items.reduce<SelectOption[]>(
                  (acc, record) => {
                    acc.push({
                      label: (
                        <div className="flex gap-2 items-center">
                          <Avatar
                            size={"small"}
                            icon={<UserOutlined rev={undefined} />}
                          />
                          <span>{`${record?.elderly?.last_name?.substring(
                            0,
                            1
                          )}. ${record?.elderly?.first_name}`}</span>
                        </div>
                      ),
                      value: record.elderly?.id,
                    });
                    return acc;
                  },
                  []
                )}
              />
            );
          }}
        </ProForm.Item>
        <ProFormSelect
          name={"gender"}
          options={workersGenderArray.map((el) => ({ ...el }))}
          rules={FORM_ITEM_RULE()}
          label="Шийдвэрийн төрөл"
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
        <ProFormCheckbox className="mb-3" name="is_see_internal_regulations">
          Дотоод дүрэм журамтай танилцсан эсэх
        </ProFormCheckbox>
        <ProFormText
          name={"received_document_items"}
          // rules={FORM_ITEM_RULE()}
          label="Биетээр хүлээлгэж өгсөн бичиг баримт"
          placeholder="Сонгох"
          // className="custom-antd-selecter"
        />
      </SectionContainer>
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
    </>
  );
};
