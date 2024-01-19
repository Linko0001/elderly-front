import {
  ProFormDatePicker,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { SectionContainer, SectionField } from "components/index";
import { FORM_ITEM_RULE, PRODUCT_CATEGORY_ARRAY } from "config";

export const Info = () => {
  //   const title =
  //     (type === ProductType.event && "Event") ||
  //     (type === ProductType.coupon && "Coupon") ||
  //     ProductType.product;
  return (
    <SectionContainer label="Ерөнхий мэдээлэл">
      <div className="flex flex-row gap-2">
        <ProFormText
          name={"lastname"}
          placeholder={"Овог"}
          label="Асруулагчийн овог"
          // width={250}
        />

        <ProFormText
          name={"firstname"}
          placeholder={"Нэр"}
          width={250}
          label="Асруулагчийн нэр"
        />
      </div>
      <div className="flex flex-row gap-2">
        <SectionField
          label="Регистрийн дугаар"
          children={
            <ProFormText
              name={"description"}
              placeholder={"Регистр"}
              width={250}
            />
          }
        />
        <SectionField
          label="Нас"
          children={
            <ProFormSelect
              name={"category"}
              options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
              width={120}
            />
          }
        />
        <SectionField
          label="Хүйс"
          children={
            <ProFormSelect
              name={"category"}
              options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
              width={120}
            />
          }
        />
      </div>
      <div className="flex flex-row gap-2">
        <SectionField
          label={"Асрамжид ирсэн огноо"}
          children={
            <>
              <ProFormDatePicker
                name={"start_date"}
                rules={FORM_ITEM_RULE()}
                width={250}
                placeholder={"Огноо сонгох"}
              />
            </>
          }
        />
        <SectionField
          label={"Гарсан огноо"}
          children={
            <>
              <ProFormDatePicker
                name={"end_date"}
                rules={FORM_ITEM_RULE()}
                width={250}
                placeholder={"Огноо сонгох"}
              />
            </>
          }
        />
      </div>
      <SectionField
        label={"Асруулж байгаа шалтгаан"}
        children={
          <>
            <ProFormTextArea
              name="care-reason"
              placeholder="Асруулах болсон шалтгааныг дэлгэрэнгүй бичнэ үү."
              //   fieldProps={inputTextAreaProps}
            />
          </>
        }
      />
      <SectionField
        label="Боловсрол"
        children={
          <ProFormSelect
            name={"category"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
            placeholder={"Сонгоно уу."}
            // width={120}
          />
        }
      />
    </SectionContainer>
  );
};
