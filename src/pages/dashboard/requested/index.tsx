import { ITable } from "components/table";
import React from "react";
import { useEffect, useState } from "react";
import { useDebounceFn, useRequest } from "ahooks";
import { Card, Avatar } from "antd";
// import { OfferCategory, OfferCategoryArray } from "service/report/types";
import InitTableHeader from "components/table-header";
import { ExportButton, FilterForm } from "components/index";
import { exportFromTable } from "utils/export";
import {
  FamilyName,
  FirstName,
  Gender,
  LastName,
  RegisterID,
} from "../report/column";
import { ProductColumnLimitation } from "../products/column";
import { useAtom } from "jotai";
import { atomProductForm } from "../products/store";

const DeceasedCitizensPage: React.FC = () => {
  const [form] = useAtom(atomProductForm);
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
    <div className="flex flex-col gap-4">
      <FilterForm
        initialValues={{
          ...form,
        }}
        hideFilters
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            customHeaderTitle="Ирсэн хүсэлтийн жагсаалт"
            hideCreate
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
        <ITable<any>
          scroll={{ x: 2000 }}
          dataSource={data}
          // loading={list.loading}
          total={data?.length}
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
              width: 100,
              dataIndex: "list_order",
              title: "Аймаг / Нийслэл",
            },
            {
              width: 100,
              dataIndex: "list_order",
              title: "Сум / Дүүрэг",
            },
            {
              // width: 130,
              dataIndex: "list_order",
              title: "Баг / Хороо",
            },
            {
              width: 150,
              dataIndex: "list_order",
              title: "Байшин / Байр",
            },
            {
              width: 120,
              dataIndex: "list_order",
              title: "Хашаа / Хаалганы  дугаар",
            },
            {
              width: 100,
              dataIndex: "list_order",
              title: "Нас барсан огноо",
            },
            {
              width: 100,
              dataIndex: "list_order",
              title: "Шалтгаан",
            },
            {
              width: 100,
              dataIndex: "list_order",
              title: "Шүүх эмнэлэгт",
            },
            {
              width: 100,
              dataIndex: "list_order",
              title: "Оршуулгын ажил",
            },
          ]}
        />
      </Card>
    </div>
  );
};

export default DeceasedCitizensPage;
