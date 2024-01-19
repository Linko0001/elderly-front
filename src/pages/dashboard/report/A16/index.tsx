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
import { useAtom } from "jotai";
import { atomWorkersForm } from "pages/dashboard/workers/store";
import workers from "service/workers";

const DieInformation: React.FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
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
  const list = useRequest(workers.getWorkers, {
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
          customHeaderTitle="Нас барсан асруулагчын мэдээ"
          hideCreate
          refresh={() => list.run({ ...form })}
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
      <ITable<any>
        scroll={{ x: 2000 }}
        hideAction
        // loading={list.loading}
        dataSource={list?.data?.items ?? []}
        total={list.data?.total}
        loading={list.loading}
        form={form}
        // refresh={(values) => run(values)}
        refresh={(values) => list.run({ ...form, ...values })}
        columns={[
          FamilyName,
          LastName,
          FirstName,
          RegisterID,
          Gender,
          ProductColumnLimitation,
          {
            width: 150,
            dataIndex: "list_order",
            title: "Аймаг / Нийслэл",
          },
          {
            // width: 100,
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
            title: "Гудамж / Хороолол",
          },
          {
            width: 120,
            dataIndex: "list_order",
            title: "Байшин / Байр",
          },
          {
            width: 190,
            dataIndex: "list_order",
            title: "Хашаа / Хаалганы  дугаар",
          },
          {
            // width: 100,
            dataIndex: "list_order",
            title: "Нас барсан огноо",
          },
          {
            // width: 100,
            dataIndex: "list_order",
            title: "Шалтгаан",
          },
          {
            // width: 150,
            dataIndex: "list_order",
            title: "Тайлбар",
          },
          {
            // width: 150,
            dataIndex: "list_order",
            title: "Шүүх эмнэлэгт",
          },
          {
            // width: 150,
            dataIndex: "list_order",
            title: "Оршуулгын ажил",
          },
        ]}
      />
    </Card>
  );
};

export default DieInformation;
