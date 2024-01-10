import { ITable } from "components/table";
import React from "react";
import offer from "service/report";
import { Offer } from "service/report/types";
import { useEffect, useState } from "react";
import { useDebounceFn, useRequest } from "ahooks";
import { Tabs, Tooltip, notification, Card } from "antd";
import {
  FilterReportButton,
  FilterTypeline,
  OfferCategory,
  OfferCategoryArray,
  OfferType,
} from "service/report/types";
import InitTableHeader from "components/table-header";
import { ExportButton } from "components/index";
import { exportFromTable } from "utils/export";
import {
  FamilyName,
  FirstName,
  Gender,
  LastName,
  ProductColumnLimitation,
  RegisterID,
} from "../column";

const ReportOfCareGivers: React.FC = () => {
  const [data, setData] = useState<any>();
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });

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
  // const [filter, setFilter] = useState<any>({
  //   page: 0,
  //   pageSize: 20,
  // });
  // const list = useRequest(offer.list, {
  //   manual: true,
  //   onError: (err) => notification.error({ message: err.message }),
  // });

  // const run = (values?: any) => {
  //   list.run({
  //     ...filter,
  //     ...values,
  //     limit: values?.pageSize,
  //     created_at: filter.full_date,
  //   });
  // };

  // const debounceSet = useDebounceFn((values) => setFilter(values), {
  //   wait: 500,
  // });

  // useEffect(() => {
  //   run();
  // }, [filter]);

  return (
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          customHeaderTitle="Байгууллагаар асруулагчийн жилийн мэдээ"
          hideCreate
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Байгууллагаар асруулагчийн жилийн мэдээ"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<Offer>
        dataSource={data}
        // loading={list.loading}
        total={data?.length}
        scroll={{ x: 2000 }}
        hideAction
        // refresh={(values) => run(values)}
        columns={[
          FamilyName,
          LastName,
          FirstName,
          RegisterID,
          Gender,
          ProductColumnLimitation,
          {
            title: "Үндсэн харьяалал",
            children: [
              {
                width: 120,
                dataIndex: "list_order",
                title: "Аймаг / Нийслэл",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Үндсэн харьяалал Сум / Дүүрэг",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Баг / Хороо",
              },
            ],
          },
          {
            width: 100,
            align: "center",
            dataIndex: "list_order",
            title: "Гэрлэлтийн байдал",
          },
          {
            title: "Өмнө амьдарч байсан хаяг",
            children: [
              {
                width: 120,
                dataIndex: "list_order",
                title: "Аймаг / Нийслэл",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Сум / Дүүрэг",
              },
              {
                width: 130,
                dataIndex: "list_order",
                title: "Баг / Хороо",
              },
            ],
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Хүүхдийн тоо",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Боловсрол",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Архаг хууч өвчтэй эсэх",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Байнгын асаргаа",
          },
          {
            title: "Нийгмийн даатгал",
            children: [
              {
                width: 100,
                dataIndex: "list_order",
                title: "Тэтгэвэр",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Халамж",
              },
              {
                width: 150,
                dataIndex: "list_order",
                title: "Халамжийн бусад үйлчилгээ",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Даатгалын хөнгөлөлт",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Халамжийн хөнгөлөлт",
              },
              {
                width: 100,
                dataIndex: "list_order",
                title: "Амралт сувилал",
              },
            ],
          },
        ]}

        // CreateComponent={tab === OfferType.TOP_TEN ? Create : CreateForYou}
        // UpdateComponent={Update}
        // RemoveModelConfig={{
        //   action: offer.deleteOffer,
        //   config: (record) => ({
        //     title: "Delete",
        //     uniqueKey: record?.id,
        //     display:
        //       record?.category === OfferCategory.PRODUCT
        //         ? record?.product?.name
        //         : record?.service?.name,
        //     body: { ...(record || []) },
        //   }),
        // }}
      />
    </Card>
  );
};

export default ReportOfCareGivers;
