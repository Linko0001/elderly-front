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
import List from "./grid";
import CustomPagination from "components/pagination";
import { atomWorkersForm } from "../../../utils/store";
import workers from "service/workers";
import dayjs from "dayjs";
import careInformation from "service/care-information";
// import { CreateEvent } from "./create";
// import { UpdateEVent } from "./update";

const CareInformation: FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [selectedToggle, setSelectedToggle] = useState<string>("list");
  const [create, setCreate] = useState<boolean>(false);

  const list = useRequest(careInformation.getElderlyList, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    console.log("formchiyawa");
    run();
  }, [form]);

  const run = (values?: any) => {
    list.run({
      ...form,
      ...values,
    });
  };

  const handleToggle = (value: string) => {
    setSelectedToggle(value);
  };

  return (
    <div className="flex flex-col gap-4">
      <FilterForm
        initialValues={{
          ...form,
        }}
        setselecteddate={setForm}
      />
      <Card
        className={
          selectedToggle === "list"
            ? "custom-ant-card-padding-remove"
            : "custom-ant-card-padding-top-remove"
        }
      >
        <div className={selectedToggle === "list" ? "p-4 pb-0" : "py-4 pb-0"}>
          <InitTableHeader
            handleToggle={handleToggle}
            selectedToggle={selectedToggle}
            customHeaderTitle="Асруулагчдын дэлгэрэнгүй мэдээлэл"
            hideToggle
            refresh={() => list.run({ ...form })}
            setCreate={setCreate}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Асруулагчдын дэлгэрэнгүй мэдээлэл"],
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
        {selectedToggle === "list" ? (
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
                dataIndex: "family_name",
                title: "Ургийн овог",
                align: "left",
                render: (_, record) => (
                  <div className="flex gap-2">
                    <span className="text-xs text-[#475467] font-normal">
                      {record.family_name}
                    </span>
                  </div>
                ),
              },
              {
                dataIndex: "first_name",
                title: "Овог",
                align: "left",
                render: (_, record) => (
                  <div className="flex gap-2">
                    <span className="text-xs text-[#475467] font-normal">
                      {record.last_name}
                    </span>
                  </div>
                ),
              },
              {
                dataIndex: "last_name",
                title: "Нэр",
                render: (_, record) => (
                  <span className="text-xs text-[#475467] font-normal">
                    {record.first_name}
                  </span>
                ),
              },
              {
                dataIndex: "email",
                title: "Төрсөн огноо",
                render: (_, record) => (
                  <span className="text-xs text-[#475467] font-normal">
                    {dayjs(record.birth_date).format("YYYY-MM-DD")}
                  </span>
                ),
              },
              {
                dataIndex: "rd",
                title: "Регистрийн дугаар",
                render: (_, record) => (
                  <span className="text-xs text-[#475467] font-normal">
                    {record.rd}
                  </span>
                ),
              },
              {
                dataIndex: "gender",
                title: "Хүйс",
                width: 80,
                render: (_, record) => (
                  <span className="text-xs text-[#475467] font-normal">
                    {record.gender === "male" ? "Эр" : "Эм"}
                  </span>
                ),
              },
              {
                dataIndex: "phone",
                title: "Утасны дугаар",
                render: (_, record) => (
                  <span className="text-xs text-[#475467] font-normal">
                    {record.phone}
                  </span>
                ),
              },
              {
                dataIndex: "position",
                title: "Албан тушаал",
                render: (_, record) => (
                  <span className="text-xs text-[#475467] font-normal">
                    {record.position}
                  </span>
                ),
              },
              {
                dataIndex: "email",
                title: "Ажилтны төрөл",
                render: (_, record) => (
                  <span className="text-xs text-[#475467] font-normal">
                    {record?.type || "-"}
                  </span>
                ),
              },
              {
                dataIndex: "phone",
                title: "Ажилласан жил",
                render: (_, record) => (
                  <span className="text-xs text-[#475467] font-normal">
                    {record?.year || "-"}
                  </span>
                ),
              },
            ]}
            DetailComponent={DetailService}
            CreateComponent={CreateService}
            create={create as boolean}
            setCreate={setCreate}
            RemoveModelConfig={{
              action: careInformation.deleteElderly,
              config: (record) => ({
                uniqueKey: record?.id,
                display: record?.first_name,
                title: "Remove",
              }),
            }}
          />
        ) : (
          <>
            <div className="flex gap-5">
              <div className="grid xl:grid-cols-7 lg:grid-cols-5 gap-4 md:grid-cols-4 grid-cols-1">
                {/* {list?.items?.map(
                  (el: { images: any[][]; title: string; brand: string }) => (
                    <List
                      image={el.images[0]}
                      name={el?.title}
                      brand={el.brand}
                    />
                  )
                )} */}
              </div>
            </div>
            <CustomPagination />
          </>
        )}
      </Card>
    </div>
  );
};

export default CareInformation;
