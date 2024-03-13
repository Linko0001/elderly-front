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
// import { CreateService } from "./actions/create";
import InitTableHeader from "components/table-header";
import CustomPagination from "components/pagination";
import { CreateService } from "../others/actions/create";
// import { CreateEvent } from "./create";
// import { UpdateEVent } from "./update";

const MoneyPage: FC = () => {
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
            customHeaderTitle="Мөнгөн хандив"
            setCreate={setCreate}
            searchPlaceHolder="Овог, нэр , дансны дугаар , дүн"
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Мөнгөн хандив"],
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
              title: "Овог",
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
              title: "Нэр",
              //   render: (_, record) => (
              //     <span className="">{record.category}</span>
              //   ),
            },
            {
              dataIndex: "email",
              title: "Гүйлгээний төрөл",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.email} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Шилжүүлсэн данс",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Шилжүүлсэн данс",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Гүйлгээний утга",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
          ]}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          hideAction
        />
      </Card>
    </div>
  );
};

export default MoneyPage;
