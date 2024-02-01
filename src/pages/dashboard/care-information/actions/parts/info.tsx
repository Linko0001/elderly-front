import {
  ProFormDatePicker,
  ProFormDigit,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { SectionContainer, SectionField } from "components/index";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  workersGenderArray,
} from "config";

export const Info = () => {
  return (
    <SectionContainer label="Ерөнхий мэдээлэл">
      <ProFormText
        name={"first_name"}
        placeholder={"Овог"}
        label="Асруулагчийн овог"
      />

      <ProFormText
        name={"last_name"}
        placeholder={"Нэр"}
        label="Асруулагчийн нэр"
      />

      <ProFormText
        label="Регистрийн дугаар"
        name={"rd"}
        placeholder={"Регистр"}
      />
      <ProFormDigit label="Нас" name={"age"} placeholder={"Нас"} />
      <ProFormSelect
        name={"gender"}
        options={workersGenderArray.map((el) => ({ ...el }))}
        rules={FORM_ITEM_RULE()}
        label="Хүйс"
      />
      <ProFormSwitch
        name="is_disability"
        label="Хөгжлийн бэрхшээлтэй эсэх"
        style={{
          display: "flex",
        }}
      />
      <ProFormText
        rules={FORM_ITEM_RULE()}
        name={"education"}
        placeholder={"Боловсрол"}
        label="Боловсрол"
      />
      <ProFormText
        rules={FORM_ITEM_RULE()}
        name={"occupation"}
        placeholder={"Мэргэжил"}
        label="Мэргэжил"
      />
      <ProFormDigit
        rules={FORM_ITEM_RULE()}
        name={"pension"}
        placeholder={"Тэтгэвэр тогтоолт"}
        label="Тэтгэвэр тогтоолт"
      />
      <ProFormText
        rules={FORM_ITEM_RULE()}
        name={"marriage"}
        placeholder={"Гэрлэлт"}
        label="Гэрлэлт"
      />
      <ProFormDigit
        rules={FORM_ITEM_RULE()}
        name={"family_count"}
        placeholder={"Ам бүлийн тоо"}
        label="Ам бүлийн тоо"
      />
      <ProFormDigit
        rules={FORM_ITEM_RULE()}
        name={"children_count"}
        placeholder={"Хүүхдийн тоо"}
        label="Хүүхдийн тоо"
      />
      <ProFormText
        rules={FORM_ITEM_RULE()}
        name={"main_address"}
        placeholder={"Үндсэн захиргаа хаяг"}
        label="Хаяг"
      />
      <ProFormTextArea
        label={"Асруулж байгаа шалтгаан"}
        name="reason"
        placeholder="Асруулах болсон шалтгааныг дэлгэрэнгүй бичнэ үү."
      />
    </SectionContainer>
  );
};
