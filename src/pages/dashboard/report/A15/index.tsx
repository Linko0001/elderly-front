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

const MovingInformation: React.FC = () => {
  const [filter, setFilter] = useState<any>({
    page: 0,
    pageSize: 20,
  });
  const [data, setData] = useState<any>();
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
          customHeaderTitle="Байгууллагаар асруулагчийн шилжилт хөдөлгөөний мэдээ"
          hideCreate
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Байгууллагаар асруулагчийн шилжилт хөдөлгөөний мэдээ"],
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
        scroll={{ x: 1300 }}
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
            width: 120,
            dataIndex: "list_order",
            title: "Шилжсэн огноо",
          },
          {
            width: 120,
            dataIndex: "list_order",
            title: "Шилжсэн төрөл",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Шилжсэн газар",
          },
          {
            // width: 150,
            dataIndex: "list_order",
            title: "Шилжсэн шалтгаан",
          },
          {
            width: 150,
            dataIndex: "list_order",
            title: "Тайлбар",
          },
        ]}
      />
    </Card>
  );
};

export default MovingInformation;
