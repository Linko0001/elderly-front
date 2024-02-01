import {
  ProFormDateTimePicker,
  ProFormItem,
  ProFormSelect,
  ProFormSwitch,
  ProFormText,
  ProFormTextArea,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Col, Row, Space, Switch, notification } from "antd";
import {
  SectionContainer,
  SectionField,
  UploadDraggerButton,
} from "components/index";
import { SectionInlineField } from "components/modal/section";
import { IProFormSelect } from "components/select";
import {
  FORM_ITEM_RULE,
  PRODUCT_CATEGORY_ARRAY,
  SERVICE_STATUS_ARRAY,
} from "config";
import careInformation from "service/care-information";
import merchantService from "service/merchantService";
import { ServiceStatusType } from "service/merchantService/type";
import { ProductType } from "service/product/type";

interface DataType {
  // Define the properties of the objects in the array
}

interface ListType {
  data: any[];
  // Other properties...
}
export const HealtInfo = (open: any) => {
  const list: any = useRequest(() => careInformation.getLaboratory(), {
    onSuccess: (hello) => {
      console.log(hello, "hello");
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
    ready: open,
  });

  // console.log(
  //   list?.data?.map((el: any) => {
  //     console.log(el.name, "list_labarotary");
  //   })
  // );
  // const data = list?.data?.slice(0, 3);
  return (
    <SectionContainer label="Эрүүл мэндийн байдал">
      <div>
        {list?.data?.map((el: any) => {
          return (
            <SectionField
              label={el.name}
              children={
                <UploadDraggerButton key={el.id} name={`file_${el.id}`} />
              }
            />
          );
        })}
      </div>
    </SectionContainer>
  );
};
