import {
  ProFormDatePicker,
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Space, Switch } from "antd";
import { SectionContainer, SectionField } from "components/index";
import { SectionInlineField } from "components/modal/section";
import { IProFormSelect } from "components/select";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  SERVICE_STATUS_ARRAY,
} from "config";
import { useState } from "react";
import merchantService from "service/merchantService";
import { ServiceStatusType } from "service/merchantService/type";
import { ProductType } from "service/product/type";

export const Info = () => {
  const [foodreadonly, setReadonly] = useState(false);
  const [addreadonly, setAddReadonly] = useState(false);
  //   const title =
  //     (type === ProductType.event && "Event") ||
  //     (type === ProductType.coupon && "Coupon") ||
  //     ProductType.product;
  return (
    <SectionContainer label="Ерөнхий мэдээлэл">
      <div className="flex flex-row gap-2">
        <SectionField
          label="Ургийн овог"
          children={
            <ProFormText name={"lastname"} placeholder={"Ургийн овог"} />
          }
        />
        <SectionField
          label="Овог"
          children={<ProFormText name={"firstname"} placeholder={"Овог"} />}
        />
      </div>
      <div className="flex flex-row gap-2">
        <SectionField
          label="Нэр"
          children={<ProFormText name={"description"} placeholder={"Нэр"} />}
        />
        <SectionField
          label="Регистрийн дугаар"
          children={
            <ProFormText name={"description"} placeholder={"Регистр"} />
          }
        />
      </div>
      <SectionField
        label="Хүйс"
        children={
          <ProFormSelect
            name={"category"}
            options={PRODUCT_CATEGORY_ARRAY.map((el) => ({ ...el }))}
            rules={FORM_ITEM_RULE()}
            width={235}
          />
        }
      />
      <div className="flex flex-row gap-2">
        <SectionField
          label="Цахим шуудан"
          children={
            <ProFormText
              name={"lastname"}
              placeholder={"sample@example.cг"}
              width={235}
            />
          }
        />
        <SectionField
          label="Утас"
          children={
            <ProFormText
              name={"firstname"}
              placeholder={"Утас"}
              fieldProps={{
                addonBefore: "+976",
              }}
              width={235}
            />
          }
        />
      </div>
      <SectionInlineField
        label="Хөгжлийн бэрхшээлтэй эсэх"
        children={
          <Switch
            // name={"ongoing-care"}
            // label="Байнгын асаргаа шаардлагатай эсэх"
            className=""
          />
        }
      />
      <div className="flex flex-row gap-2 mt-3">
        <SectionField
          label="Албан тушаал"
          children={
            <ProFormText
              name={"lastname"}
              placeholder={"Албан тушаал"}
              width={235}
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
              width={235}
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
              width={235}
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
              width={115}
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
              width={115}
            />
          }
        />
      </div>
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
    </SectionContainer>
  );
};
