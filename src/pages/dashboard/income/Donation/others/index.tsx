import { useRequest } from "ahooks";
import { Button, Card, notification } from "antd";
import { ExportButton, FilterForm, ITable } from "components/index";
import { useAtom } from "jotai";
import { FC, useEffect, useState } from "react";
import { exportFromTable } from "utils/export";
import { Avatar } from "antd";
// import { atomProductForm } from "../products/store";
import { divIcon } from "leaflet";
// import { UpdateService } from "./actions/update";
// import { DetailService } from "./actions/detail";
import { CreateService } from "./actions/create";
import InitTableHeader from "components/table-header";
import CustomPagination from "components/pagination";
import { UpdateService } from "./actions/update";
// import { CreateEvent } from "./create";
// import { UpdateEVent } from "./update";

const OtherPage: FC = () => {
  //   const [form] = useAtom(atomProductForm);
  const [data, setData] = useState<any>();
  const [create, setCreate] = useState<boolean>(false);

  // const list = useRequest(product.list, {
  //   manual: true,
  //   onError: (err) =>
  //     notification.error({
  //       message: err.message,
  //     }),
  // });
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products");
        const jsonData = await response.json();
        setData(jsonData?.products);
        console.log(jsonData);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  // useEffect(() => {
  //   run();
  // }, [form]);

  // const run = (values?: any) => {
  //   list.run({
  //     ...form,
  //     type: ProductType.event,
  //     created_at: form.full_date,
  //     ...values,
  //   });
  // };

  return (
    <div className="flex flex-col gap-4">
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            addButtonName="Хандив"
            customHeaderTitle="Бусад хандив"
            setCreate={setCreate}
            // searchPlaceHolder="Нэр, бараа, утасны дугаар"
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Бусад хандив"],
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
          total={data?.length}
          // loading={list.loading}
          dataSource={data ?? []}
          // refresh={(values) =>
          //   list.run({ ...form, created_at: form.full_date, ...values })
          // }
          scroll={{ x: 1300 }}
          columns={[
            {
              dataIndex: "title",
              title: "Хандивлагчийн нэр",
              width: 150,
              align: "left",
              render: (_, record) => (
                <div className="flex gap-2">
                  <Avatar
                    shape="circle"
                    style={{ backgroundColor: "" }}
                    size={25}
                    src={record?.images ? record?.images[0] : "-"}
                  >
                    {/* {record.images[0]} */}
                  </Avatar>
                  <span className="">{record.title}</span>
                </div>
              ),
            },
            {
              dataIndex: "category",
              title: "Хандивласан бараа",
              width: 120,
              //   render: (_, record) => (
              //     <span className="">{record.category}</span>
              //   ),
            },
            {
              width: 100,
              dataIndex: "email",
              title: "Тоо ширхэг",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.email} -
                </span>
              ),
            },
            {
              width: 100,
              dataIndex: "phone",
              title: "Утасны дугаар",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              width: 100,
              dataIndex: "phone",
              title: "Огноо",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              //   width: 200,
              dataIndex: "description",
              title: "Тайлбар",
              render: (_, record) => (
                <span className="">{record.description}</span>
              ),
            },
          ]}
          CreateComponent={CreateService}
          UpdateComponent={UpdateService}
          create={create as boolean}
          setCreate={setCreate}
        />
      </Card>
    </div>
  );
};

export default OtherPage;
