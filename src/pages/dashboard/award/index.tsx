import { useRequest } from "ahooks";
import { Button, Card, notification } from "antd";
import { ExportButton, FilterForm, ITable } from "components/index";
import { useAtom } from "jotai";
import { FC, useEffect, useState } from "react";
import { exportFromTable } from "utils/export";
import { Avatar } from "antd";
import { atomProductForm } from "../products/store";
import { divIcon } from "leaflet";
import { UpdateService } from "./actions/update";
import { DetailService } from "./actions/detail";
import { CreateService } from "./actions/create";
import InitTableHeader from "components/table-header";
import CustomPagination from "components/pagination";
import { atomWorkersForm } from "utils/store";
import award from "service/award";
import dayjs from "dayjs";
// import { CreateEvent } from "./create";
// import { UpdateEVent } from "./update";

const AwardPage: FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [create, setCreate] = useState<boolean>(false);

  const list = useRequest(award.getAward, {
    manual: true,
    onSuccess: (hello) => {
      // console.log(hello, "hello");
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    run();
  }, [form]);

  const run = (values?: any) => {
    list.run({
      ...form,
      ...values,
    });
  };

  return (
    <div className="flex flex-col gap-4">
      <FilterForm
        initialValues={{
          ...form,
        }}
        setselecteddate={setForm}
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            addButtonName="Нэмэх"
            searchPlaceHolder="Овог, нэр , албан тушаал "
            customHeaderTitle="Ажилчдын шагналын судалгаа"
            setCreate={setCreate}
            refresh={() => list.run({ ...form })}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Ажилчдын шагналын судалгаа"],
                      window.document.getElementById(
                        "main-table"
                      ) as HTMLElement,
                      window
                    );
                  }}
                />
              </div>
            }
          />
        </div>
        <ITable<any>
          total={list.data?.total}
          loading={list.loading}
          dataSource={list?.data?.items ?? []}
          refresh={(values) => list.run({ ...form, ...values })}
          scroll={{ x: 1300 }}
          UpdateComponent={UpdateService}
          form={form}
          setForm={setForm}
          columns={[
            {
              dataIndex: "employee",
              title: "Овог",
              align: "left",
              render: (value: any) => (
                <div className="text-xs text-[#475467] font-normal">
                  <span className="">{value?.family_name || ""}</span>
                </div>
              ),
            },
            {
              dataIndex: "employee",
              title: "Нэр",
              render: (value: any) => (
                <div className="text-xs text-[#475467] font-normal">
                  <span>{value?.first_name || ""}</span>
                </div>
              ),
            },
            {
              dataIndex: "employee",
              title: "Албан тушаал",
              render: (value: any) => (
                <div className="text-xs text-[#475467] font-normal">
                  <span>{value?.position || ""}</span>
                </div>
              ),
            },
            {
              dataIndex: "phone",
              title: "Ажилласан жил",
              render: (value: any) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value.phone || ""}
                </span>
              ),
            },
            {
              dataIndex: "created_at",
              title: "Шагнуулсан огноо",
              render: (value: any) => (
                <span className="text-xs text-[#475467] font-normal">
                  {dayjs(value).format("YYYY-MM-DD")}
                </span>
              ),
            },
            {
              dataIndex: "description",
              title: "Шагналын мэдээлэл",
              render: (value: any) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value}
                </span>
              ),
            },
            // {
            //   dataIndex: "phone",
            //   title: "Хавсралт",
            //   render: (value: any) => (
            //     <span className="text-xs text-[#475467] font-normal">
            //       {record.phone} -
            //     </span>
            //   ),
            // },
          ]}
          DetailComponent={DetailService}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          // UpdateComponent={UpdateMerchant}
          RemoveModelConfig={{
            action: award.deletereward,
            config: (record) => ({
              uniqueKey: record?.id,
              display: record?.full_name,
              title: "Remove",
            }),
          }}
          // hideAction
        />
      </Card>
    </div>
  );
};

export default AwardPage;
