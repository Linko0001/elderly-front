import {
  ProFormDatePicker,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Col, Row, Switch } from "antd";
import {
  SectionContainer,
  SectionField,
  UploadButton,
  UploadDraggerButton,
} from "components/index";
import { SectionInlineField } from "components/modal/section";
import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";
import { useState } from "react";

export const Info = () => {
  const [readonly, setReadonly] = useState(false);

  return (
    <>
      <ProFormSelect
        label="Ажилтан"
        name={"employ_name"}
        options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
        rules={FORM_ITEM_RULE()}
        placeholder={"Сонгоно уу."}
      />

      <div className="h-px bg-[#EAECF0] mb-2"></div>

      <>
        <ProFormTextArea
          label={"Сургалтын нэр"}
          name="training_name"
          placeholder="Сургалтын нэр"
          //   fieldProps={inputTextAreaProps}
        />
      </>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <ProFormDatePicker
            name={"birth_date"}
            rules={FORM_ITEM_RULE()}
            placeholder={"Огноо сонгох"}
            label={"Сургалт эхэлсэн огноо"}
            width={300}
          />
        </Col>
        <Col span={12}>
          <ProFormText
            label="Үргэлжилсэн хугацаа"
            name={"бday"}
            placeholder={"Хоног оруулна уу."}
            //   width={250}
          />
        </Col>
      </Row>
      <SectionInlineField
        label="Сертификат"
        children={
          <Switch
            checked={readonly}
            onChange={setReadonly}
            className="m-0 p-0"
          />
        }
      />
      <SectionContainer
        children={
          <UploadDraggerButton
            name={"bannerImages"}
            required={false}
            readonly={!readonly}
          />
        }
      />
    </>
  );
};
