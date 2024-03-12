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
import { formatNumber, moneyFormat } from "utils/index";
// import { CreateEvent } from "./create";
// import { UpdateEVent } from "./update";

const SalaryPage: FC = () => {
  const [form] = useAtom(atomProductForm);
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
      <FilterForm
        initialValues={{
          ...form,
        }}
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            addButtonName="Нэмэх"
            customHeaderTitle="Ажилчдын цалин хөлсний мэдээлэл"
            setCreate={setCreate}
            toolbarItems={
              <div className="flex">
                <ExportButton
                  onClick={() => {
                    exportFromTable(
                      ["Ажилчдын цалин хөлсний мэдээлэл"],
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
          // UpdateComponent={UpdateService}
          columns={[
            {
              dataIndex: "email",
              title: "Албан тушаал",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.email} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Үндсэн ажилтан эсэх",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Ангилал",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Орон тоо",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "price",
              title: "Үндсэн цалин",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {moneyFormat(record.price) + " ₮"}
                </span>
              ),
            },
            {
              dataIndex: "stock",
              title: "Нэмэгдэл",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {moneyFormat(record.stock) + " ₮"}
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Нэмэгдэл дүн",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Хоол, унаа",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Сарын цалин",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "НДШ",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Бүгд",
              render: (_, record) => (
                <span className="text-md text-gray-900 font-medium">
                  {record.phone} -
                </span>
              ),
            },
          ]}
          // DetailComponent={DetailService}
          CreateComponent={CreateService}
          create={create as boolean}
          setCreate={setCreate}
          // UpdateComponent={UpdateMerchant}
          RemoveModelConfig={{
            // action: merchant.remove,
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

export default SalaryPage;
