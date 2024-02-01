import { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { notification } from "antd";
import { IModalForm } from "components/modal";
import { useRef } from "react";
import file from "service/file";
import {
  MerchantService,
  ServiceStatusType,
} from "service/merchantService/type";
import { ActionComponentProps } from "types";
import { Tab } from "./parts/tab";
import { Info } from "./parts/info";
import { HealtInfo } from "./parts/healt-info";
import { AddInfo } from "./parts/add-info";
import { PaidService } from "./parts/paid-service";
import { CareinformationService } from "service/care-information/types";
import careInformation from "service/care-information";
import { UploadFile } from "antd/lib";
import fileService from "service/file";
export const CreateService = ({
  ...rest
}: ActionComponentProps<CareinformationService>) => {
  const formRef = useRef<ProFormInstance>();
  const upload = useRequest(fileService.upload, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const uploadMulti = useRequest(file.uploads, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  return (
    <IModalForm
      open={rest.open}
      title="Асруулагч нэмэх"
      formRef={formRef}
      onOpenChange={() => {
        formRef.current?.resetFields();
      }}
      width={700}
      cancelText={"Болих"}
      okText={"Нэмэх"}
      scrollToFirstError={true}
      modalProps={{
        onCancel: rest.onCancel,
      }}
      // onRequest={async (values) => {
      //   if (values.menuImages) {
      //     values.menus = await uploadMulti
      //       .runAsync({
      //         names: values.menuImages?.map((el: UploadFile) => el.name),
      //         files: values.menuImages,
      //         bucket_name: BUCKET_NAMES.menus,
      //       })
      //       .then((el) => el.map((el) => el.path));
      //   }
      //   if (values.bannerImages && values.bannerImages.length > 0) {
      //     values.banners = await uploadMulti
      //       .runAsync({
      //         names: values.bannerImages?.map((el: UploadFile) => el?.name),
      //         files: values.bannerImages,
      //         bucket_name: BUCKET_NAMES.banners,
      //       })
      //       .then((el) => el.map((el) => el.path));
      //   }
      //   return merchantService.create(values);
      // }}
      onRequest={async (values) => {
        console.log(values, "values");
        if (values.file_1 && values.file_1.length > 0) {
          values.file_1 = await upload
            .runAsync({
              file: values.file_1[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_2 && values.file_2.length > 0) {
          values.file_2 = await upload
            .runAsync({
              file: values.file_2[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_3 && values.file_3.length > 0) {
          values.file_3 = await upload
            .runAsync({
              file: values.file_3[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_4 && values.file_4.length > 0) {
          values.file_4 = await upload
            .runAsync({
              file: values.file_4[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_5 && values.file_5.length > 0) {
          values.file_5 = await upload
            .runAsync({
              file: values.file_5[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_6 && values.file_6.length > 0) {
          values.file_6 = await upload
            .runAsync({
              file: values.file_6[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_7 && values.file_7.length > 0) {
          values.file_7 = await upload
            .runAsync({
              file: values.file_7[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_8 && values.file_8.length > 0) {
          values.file_8 = await upload
            .runAsync({
              file: values.file_8[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_9 && values.file_9.length > 0) {
          values.file_9 = await upload
            .runAsync({
              file: values.file_9[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        if (values.file_10 && values.file_10.length > 0) {
          values.file_10 = await upload
            .runAsync({
              file: values.file_10[0].originFileObj,
            })
            .then((el: any) => el[0].id);
        }
        return careInformation.create({
          laboratory_tests: [
            {
              file_ids: [values.file_1],
              laboratory_test_id: 1,
            },
            {
              file_ids: [values.file_2],
              laboratory_test_id: 2,
            },
            {
              file_ids: [values.file_3],
              laboratory_test_id: 3,
            },
            {
              file_ids: [values.file_4],
              laboratory_test_id: 4,
            },
            {
              file_ids: [values.file_5],
              laboratory_test_id: 5,
            },
            {
              file_ids: [values.file_6],
              laboratory_test_id: 6,
            },
            {
              file_ids: [values.file_7],
              laboratory_test_id: 7,
            },
            {
              file_ids: [values.file_8],
              laboratory_test_id: 8,
            },
            {
              file_ids: [values.file_9],
              laboratory_test_id: 9,
            },
            {
              file_ids: [values.file_10],
              laboratory_test_id: 10,
            },
          ],
          ...values,
        });
      }}
      onSuccess={rest.onFinish}
    >
      <div className="flex items-center justify-center">
        {/* <Tab
          companyItems={
            <>
              <Info />
              <HealtInfo />
              <AddInfo />
            </>
          }
          settingsItems={
            <>
              {" "}
              <div className="mb-2">
                <PaidService />
              </div>
              <Info />
              <HealtInfo />
              <AddInfo />{" "}
            </>
          }
        /> */}
        <div className="flex flex-col">
          <Info />
          <HealtInfo open={rest.open} />
          {/* <AddInfo /> */}
        </div>
      </div>
    </IModalForm>
  );
};
