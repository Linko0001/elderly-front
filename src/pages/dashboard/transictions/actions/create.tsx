import { UserOutlined } from "@ant-design/icons";
import ProForm, {
  ProFormCheckbox,
  ProFormDatePicker,
  ProFormInstance,
  ProFormSelect,
  ProFormText,
} from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Avatar, Col, Row, notification } from "antd";
import { SectionContainer, UploadButton } from "components/index";
import { IModalForm } from "components/modal";
import { IProFormSelect } from "components/select";
import { FORM_ITEM_RULE, workersGenderArray } from "config";
import { debounce } from "lodash";
import { useEffect, useRef } from "react";
import Address from "service/address";
import careInformation from "service/care-information";
import file from "service/file";
import { TransictiontypeList } from "service/transictions/types";
import { ActionComponentProps } from "types";
import { Info } from "./parts/info";

export const CreateService = ({
  ...rest
}: ActionComponentProps<TransictiontypeList>) => {
  const formRef = useRef<ProFormInstance>();
  return (
    <IModalForm
      open={rest.open}
      modalProps={{
        onCancel: rest.onCancel,
      }}
      formRef={formRef}
      title="Шилжилт хөдөлгөөн бүртгэх"
      width={1000}
      scrollToFirstError={true}
      onOpenChange={() => formRef.current?.resetFields()}
      cancelText={"Болих"}
      okText={"Бүртгэх"}
      className="px-3"
      onRequest={async (_values) => {
        // if (!!data) {
        //   if (
        //     values.three_way_contract &&
        //     values.three_way_contract.length > 0
        //   ) {
        //     values.three_way_contract = await uploadMulti
        //       .runAsync({
        //         names: values.jewelry_registry?.map(
        //           (el: UploadFile) => el?.name
        //         ),
        //         files: values.jewelry_registry,
        //       })
        //       .then((el: any) => el.map((el: any) => el.id));
        //   }
        //   if (values.jewelry_registry && values.jewelry_registry.length > 0) {
        //     values.jewelry_registry = await uploadMulti
        //       .runAsync({
        //         names: values.jewelry_registry?.map(
        //           (el: UploadFile) => el?.name
        //         ),
        //         files: values.jewelry_registry,
        //       })
        //       .then((el: any) => el.map((el: any) => el.id));
        //   }
        //   if (
        //     values.social_worker_situational &&
        //     values.social_worker_situational.length > 0
        //   ) {
        //     values.social_worker_situational = await uploadMulti
        //       .runAsync({
        //         names: values.social_worker_situational?.map(
        //           (el: UploadFile) => el?.name
        //         ),
        //         files: values.social_worker_situational,
        //       })
        //       .then((el: any) => el.map((el: any) => el.id));
        //   }
        //   if (
        //     await approveRequest.runAsync(data.id, {
        //       ...values,
        //       three_way_contract: values.three_way_contract,
        //       jewelry_registry: values.jewelry_registry,
        //       received_date: moment(values.received_date).toDate(),
        //       social_worker_situational: values.social_worker_situational,
        //       status: 6,
        //     })
        //   ) {
        //     return true;
        //   }
        // }
        return false;
      }}
      onSuccess={rest.onFinish}
    >
      <div className="bg-white rounded my-3">
        <Info />
      </div>
    </IModalForm>
  );
};
