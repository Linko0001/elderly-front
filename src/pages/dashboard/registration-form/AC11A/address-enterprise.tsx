import { Card, Col, Row } from "antd";
import React, { useRef } from "react";
import ProForm, {
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { SectionField } from "components/index";

import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";

const AddressOfEnterprise: React.FC = () => {
  const formRef = useRef<ProFormInstance>();


  return (
    <div className="w-[100vh] bg-black h-full">
      <Card title={"Аж ахуйн нэгж, байгууллагын хаяг"} className="bg-[#F5F8F8]">
        <ProForm
          formRef={formRef}
          initialValues={{
            firstName: "Test",
          }}
          onFinish={(formData: any) => {
            console.log("e", formData);
            return Promise.resolve(true);
          }}
          // submitter={}
        >
          <ProFormText
            name={"description"}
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
          <Row gutter={[24, 24]}>
            <Col span={12} className="w-full">
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                label="Аймаг / Нийслэл"
              />
            </Col>
            <Col span={12} className="w-full">
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                label="Сум / Дүүрэг"
                width={270}
              />
            </Col>
          </Row>
          {/* <SectionField
          label="Байгууллагын нэр"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Байгууллагын нэр"}
            />
          }
        />
        <div className="flex flex-row gap-2">
          <SectionField
            label="Аймаг / Нийслэл"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
          <SectionField
            label="Сум / Дүүрэг"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionField
            label="Баг / Хороо"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
          <SectionField
            label="Гудамж / Хороолол"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionField
            label="Байшин / Байр"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
          <SectionField
            label="Хашаа / Хаалганы  дугаар"
            children={
              <ProFormSelect
                name={"category"}
                options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
                rules={FORM_ITEM_RULE()}
                width={270}
              />
            }
          />
        </div>
        <div className="flex flex-row gap-2">
          <SectionField
            label="Утас"
            children={
              <ProFormText
                name={"firstname"}
                placeholder={"Утас"}
                fieldProps={{
                  addonBefore: "+976",
                }}
                width={270}
              />
            }
          />
          <SectionField
            label="Факс"
            children={
              <ProFormText
                name={"firstname"}
                placeholder={"Факс"}
                fieldProps={{
                  addonBefore: "+976",
                }}
                width={270}
              />
            }
          />
        </div>
        <SectionField
          label="Цахим шуудан"
          children={
            <ProFormText
              name={"firstname"}
              placeholder={"sample@example.domain"}
            />
          }
        /> */}
        </ProForm>
      </Card>
    </div>
  );
};

export default AddressOfEnterprise;
