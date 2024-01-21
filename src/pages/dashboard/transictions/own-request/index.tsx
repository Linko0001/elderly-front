import { ITable } from "components/table";
import React from "react";
import offer from "service/report/A16";
import { Offer } from "service/report/types";
import { useEffect, useState } from "react";
import { useDebounceFn, useRequest } from "ahooks";
import { Card, Avatar } from "antd";
import { OfferCategory, OfferCategoryArray } from "service/report/types";
import InitTableHeader from "components/table-header";
import { ExportButton } from "components/index";
import { exportFromTable } from "utils/export";
import {
  RegisterID,
  Gender,
  ProductColumnLimitation,
  FirstName,
  LastName,
  FamilyName,
} from "../column";
import { DetailService } from "./actions/detail";
import { CreateService } from "./actions/create";

const OwnRequest: React.FC = () => {
  const [data, setData] = useState<any>();
  const [create, setCreate] = useState<boolean>(false);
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

  const debounceSet = useDebounceFn((values) => setFilter(values), {
    wait: 500,
  });

  // useEffect(() => {
  //   run();
  // }, [filter]);

  return (
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          customHeaderTitle="Өөрийн хүсэлтээр гарсан асруулагчдийн жагсаалт"
          setCreate={setCreate}
          searchPlaceHolder="Овог, нэр , регистрийн дугаар "
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Өөрийн хүсэлтээр гарсан асруулагчдийн жагсаалт"],
                    window.document.getElementById("main-table") as HTMLElement,
                    window
                  );
                }}
              />
            </div>
          }
        />
      </div>
      <ITable<any>
        scroll={{ x: 2000 }}
        dataSource={data}
        // loading={list.loading}
        total={data?.length}
        // refresh={(values) => run(values)}
        DetailComponent={DetailService}
        CreateComponent={CreateService}
        create={create as boolean}
        setCreate={setCreate}
        actionWidth={100}
        columns={[
          FamilyName,
          LastName,
          FirstName,
          RegisterID,
          Gender,
          ProductColumnLimitation,
          {
            dataIndex: "list_order",
            title: "Боловсрол",
          },
          {
            dataIndex: "list_order",
            title: "Шалтгаан",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Үйлчилгээний төрөл",
          },
          {
            dataIndex: "list_order",
            title: "Төлөв",
          },
          {
            dataIndex: "list_order",
            title: "Төлөв",
          },
          {
            dataIndex: "list_order",
            title: "Гарсан огноо",
          },
        ]}
      />
    </Card>
  );
};

export default OwnRequest;
