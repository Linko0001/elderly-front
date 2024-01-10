import { ITable } from "components/table";
import React from "react";
import offer from "service/report";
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

const SalaryInformation: React.FC = () => {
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
    <Card className="custom-ant-card-padding-remove">
      <div className="p-4 pb-0">
        <InitTableHeader
          customHeaderTitle="Цалин хөслний мэдээлэл"
          hideCreate
          toolbarItems={
            <div className="flex">
              <ExportButton
                onClick={() => {
                  exportFromTable(
                    ["Асруулагчдын дэлгэрэнгүй мэдээлэл"],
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
            title: "Утасны дугаар",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Албан тушаал",
          },
          {
            // width: 130,
            dataIndex: "list_order",
            title: "Ажилд орсон огноо",
          },
          {
            width: 150,
            dataIndex: "list_order",
            title: "Нийт ажилласан жил",
          },
          {
            width: 120,
            dataIndex: "list_order",
            title: "Ажилласан жил",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Үндсэн цалин",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Шагналт цалин",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Хоол, унаа",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Түлээ, нүүрс",
          },
          {
            width: 100,
            dataIndex: "list_order",
            title: "Бусад нэмэгдэл",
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

export default SalaryInformation;
