import {
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { Button, Space } from "antd";
import { SectionContainer, SectionField } from "components/index";
import { SectionInlineField } from "components/modal/section";
import { IProFormSelect } from "components/select";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  SERVICE_STATUS_ARRAY,
} from "config";
import merchantService from "service/merchantService";
import { ServiceStatusType } from "service/merchantService/type";
import { ProductType } from "service/product/type";

export const AddInfo = () => {
  return (
    <SectionContainer label="Нэмэлт мэдээлэл">
      <SectionInlineField
        label="Байнгын асаргаа шаардлагатай эсэх"
        children={
          <ProFormSwitch
            name={"ongoing-care"}
            // label="Байнгын асаргаа шаардлагатай эсэх"
            className=""
          />
        }
      />
    </SectionContainer>
  );
};
