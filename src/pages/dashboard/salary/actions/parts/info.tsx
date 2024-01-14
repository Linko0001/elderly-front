import {
  ProFormDatePicker,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Card, Switch } from "antd";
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
  const [foodreadonly, setReadonly] = useState(false);
  const [addreadonly, setAddReadonly] = useState(false);

  return (
    <>
      <div className="flex flex-row gap-2">
        <SectionField
          label="Албан тушаал"
          children={
            <ProFormText
              name={"lastname"}
              placeholder={"Албан тушаал"}
              //   width={250}
            />
          }
        />
        <SectionField
          label="Үндсэн цалин"
          children={
            <ProFormText
              name={"firstname"}
              placeholder={"Цалин"}
              fieldProps={{
                addonAfter: "₮",
              }}
            />
          }
        />
      </div>
      <div className="flex flex-row gap-2">
        <SectionField
          label="Үндсэн ажилтан эсэх"
          children={
            <ProFormSelect
              name={"description"}
              placeholder={"Сонгоно уу"}
              width={245}
            />
          }
        />
        <SectionField
          label="Ангилал"
          children={
            <ProFormSelect
              name={"category"}
              options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
              width={100}
            />
          }
        />
        <SectionField
          label="Орон тоо"
          children={
            <ProFormSelect
              name={"category"}
              options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
              rules={FORM_ITEM_RULE()}
              width={100}
            />
          }
        />
      </div>
      <div className="h-px bg-[#EAECF0] mb-2"></div>

      <div className="flex flex-row gap-2 w-full mb-3">
        <div className="w-[50%]">
          <SectionInlineField
            label="Хоол унааны мөнгө"
            children={
              <Switch
                checked={foodreadonly}
                onChange={setReadonly}
                // name={"ongoing-care"}
                // label="Байнгын асаргаа шаардлагатай эсэх"
                className="m-0 p-0"
              />
            }
          />
          {foodreadonly && (
            <SectionField
              children={
                <ProFormText
                  name={"lastname"}
                  placeholder={"Үнэ"}
                  fieldProps={{
                    addonAfter: "₮",
                  }}
                  //   width={250}
                  //   readonly={!foodreadonly}
                />
              }
            />
          )}
        </div>
        <div className="w-[50%]">
          <SectionInlineField
            label="Нэмэгдэл"
            children={
              <Switch
                checked={addreadonly}
                onChange={setAddReadonly}
                // name={"ongoing-care"}
                // label="Байнгын асаргаа шаардлагатай эсэх"
                className="m-0 p-0"
              />
            }
          />
          {addreadonly && (
            <SectionField
              children={
                <ProFormText
                  name={"lastname"}
                  placeholder={"Үнэ"}
                  fieldProps={{
                    addonAfter: "₮",
                  }}
                  // width={250}
                />
              }
            />
          )}
        </div>
      </div>
      <SectionField
        label="Нийгмийн даатгалын шимтгэл"
        children={
          <ProFormText
            name={"contribution"}
            placeholder={"Шимтгэлийн хэмжээг оруулна уу."}
            fieldProps={{
              addonAfter: "₮",
            }}
            //   width={250}
          />
        }
      />
      <SectionField
        label="Бүгд"
        children={
          <ProFormText
            name={"all"}
            placeholder={"Дүнг оруул"}
            fieldProps={{
              addonAfter: "₮",
            }}
            //   width={250}
          />
        }
      />
    </>
  );
};
