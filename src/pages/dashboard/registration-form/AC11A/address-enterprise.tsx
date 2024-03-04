import {
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { Button, Card, Col, Row } from "antd";
import React from "react";

import { useRequest } from "ahooks";
import { FORM_ITEM_RULE } from "config";
import { FaArrowRight } from "react-icons/fa";
import Address from "service/address";

const AddressOfEnterprise = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  const city = useRequest(Address.city, {
    manual: true,
  });
  const district = useRequest(Address.district, {
    manual: true,
  });
  const khoroo = useRequest(Address.khoroo, {
    manual: true,
  });

  return (
    <div className="h-full">
      <Card title={"Аж ахуйн нэгж, байгууллагын хаяг"} className="bg-[#F5F8F8]">
        <Row gutter={[24, 24]}>
          <Col span={24}>
            <ProFormText
              name={"company_rd"}
              placeholder={"Регистр"}
              label={"Регистрийн дугаар"}
              fieldProps={{
                addonBefore: "РД",
              }}
              rules={
                (FORM_ITEM_RULE(),
                [
                  {
                    pattern: /^[а-яА-Я]{2}[0-9]{1}[0-9]{7}$/,
                    message: "Энэ талбар РД байх ёстой",
                  },
                ])
              }
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12}>
            <ProFormSelect
              name={"city_id"}
              rules={FORM_ITEM_RULE()}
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
          <Col span={12} className="w-full">
            <ProFormSelect
              name={"district_id"}
              rules={FORM_ITEM_RULE()}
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
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormSelect
              name={"khoroo_id"}
              rules={FORM_ITEM_RULE()}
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
          <Col span={12} className="w-full">
            <ProFormText
              name={"street"}
              rules={FORM_ITEM_RULE()}
              label="Гудамж / Хороолол"
              placeholder="Гудамж / Хороолол"
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormText
              name={"building"}
              rules={FORM_ITEM_RULE()}
              label="Байшин / Байр"
              placeholder="Байшин / Байр"
            />
          </Col>
          <Col span={12} className="w-full">
            <ProFormText
              name={"door_number"}
              rules={FORM_ITEM_RULE()}
              label="Хашаа / Хаалганы  дугаар"
              placeholder="Хашаа / Хаалганы  дугаар"
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormText
              name={"phone_number"}
              placeholder={"Утас"}
              label={"Утас"}
              fieldProps={{
                addonBefore: "+976",
              }}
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
        <Row gutter={[24, 24]}>
          <Col span={12} className="w-full">
            <ProFormText
              name={"email"}
              placeholder={"Цахим шуудан"}
              label={"Цахим шуудан"}
              rules={
                (FORM_ITEM_RULE(),
                [
                  {
                    pattern: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
                    message: "Энэ талбар и-мэйл хаяг байх ёстой",
                  },
                ])
              }
            />
          </Col>
          <Col span={12} className="w-full">
            <ProFormText
              name={"website"}
              rules={FORM_ITEM_RULE()}
              label="Цахим хуудас"
              placeholder="www.example.com"
              fieldProps={{
                addonBefore: "https://",
              }}
            />
          </Col>
        </Row>
        <Row gutter={[24, 24]}>
          <Col span={24} className="w-full">
            <ProFormText
              name={"facebook"}
              placeholder={"https://www.facebook.com/test"}
              label={"Facebook холбоос"}
            />
          </Col>
        </Row>

        <div className="flex justify-end ">
          <Button
            type="primary"
            onClick={() => formRef.current?.submit()}
            className="flex justify-center items-center gap-2"
          >
            Үргэжлүүлэх
            <FaArrowRight />
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AddressOfEnterprise;
