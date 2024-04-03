import {
  ProFormDatePicker,
  ProFormDigit,
  ProFormSelect,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Col, Row } from "antd";
import { UploadButton } from "components/index";
import { FORM_ITEM_RULE } from "config";
import moment from "moment";
import { useState } from "react";
import { NormativeTypeArrayOptions } from "service/finance/type";
import { moneyFormat } from "utils/index";

interface SelectOption {
  value: number;
  label: React.ReactNode;
}

export const Info = ({ formRef }: any) => {
  const [amount, setAmount] = useState(0);

  console.log(formRef.current, "sd");
  return (
    <>
      <ProFormDatePicker
        fieldProps={{
          disabledDate: (current) => {
            return current && current > moment().endOf("day");
          },
        }}
        name={"date"}
        rules={FORM_ITEM_RULE()}
        placeholder={"Огноо сонгох"}
        label={"Огноо"}
      />
      <ProFormSelect
        name={"normative_type_id"}
        label="Норматив зардлын төрөл"
        shouldUpdate
        fieldProps={{
          showSearch: true,
          filterOption: false,
        }}
        required
        placeholder="Сонгох"
        options={NormativeTypeArrayOptions.map((el) => ({ ...el }))}
        initialValue={NormativeTypeArrayOptions[0].value}
      />
      <ProFormDigit
        name={"amount"}
        fieldProps={{
          addonAfter: "₮",
          onChange: (e: any) => {
            setAmount(e);
          },
        }}
        placeholder={"21’000’000"}
        label={"Зарцуулалт"}
        rules={FORM_ITEM_RULE()}
        convertValue={(value) => moneyFormat(value)}
      />
      <ProFormTextArea
        name={"description"}
        placeholder={"Тайлбар"}
        label={"Тайлбар"}
        rules={FORM_ITEM_RULE()}
      />
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <UploadButton
            required={amount > 20000000 ? true : false}
            name={"order_files"}
            label="Тушаал"
            disabled={amount > 20000000 ? false : true}
            extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
          />
        </Col>
        <Col span={12}>
          <UploadButton
            required={amount > 20000000 ? true : false}
            name={"meeting_note_files"}
            label="Хурлын тэмдэглэл"
            disabled={amount > 20000000 ? false : true}
            extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
          />
        </Col>
      </Row>
      <Row gutter={[24, 24]}>
        <Col span={12}>
          <UploadButton
            required={amount > 20000000 ? true : false}
            name={"contract_files"}
            label="Гэрээ"
            disabled={amount > 20000000 ? false : true}
            extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
          />
        </Col>
        <Col span={12}>
          <UploadButton
            required={amount > 20000000 ? true : false}
            name={"advice_files"}
            label="Зөвлөмж"
            disabled={amount > 20000000 ? false : true}
            extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
          />
        </Col>
      </Row>
    </>
  );
};
