import { Card } from "antd";
import React, { useState } from "react";
import { RequestType } from "service/workers";
import InfoIcon from "assets/icons/info-circle.svg";
import All from "./tabs/all";
import { useAtom } from "jotai";
import { atomProductForm } from "../products/store";
import InitTableHeader from "components/table-header";
import { ExportButton, FilterForm } from "components/index";
import { exportFromTable } from "utils/export";
import CustomPagination from "components/pagination";
import { CreateService } from "./actons/create";

const data = [
  {
    image: "BE",
    name: "Battulga",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    email: "tugsking2002@gmail.com",
    state: 0,
    phone: "95614460",
    date: Date.now(),
    id: 12,
  },
  {
    image: "BE",
    name: "Battulga",
    surname: "Enkhtur",
    email: "tugsking2002@gmail.com",
    registrationNumber: "МИ95091515",
    state: 1,
    phone: "95614460",
    date: Date.now(),
    id: 95,
  },
  {
    image: "BE",
    phone: "95614460",
    name: "Battulga",
    surname: "Enkhtur",
    email: "tugsking2002@gmail.com",
    registrationNumber: "МИ95091515",
    state: 2,
    date: Date.now(),
    id: 92,
  },
  {
    image: "BE",
    name: "Battulga",
    phone: "95614460",
    surname: "Enkhtur",
    email: "tugsking2002@gmail.com",
    registrationNumber: "МИ95091515",
    state: 3,
    date: Date.now(),
    id: 90,
  },
  {
    image: "BE",
    phone: "95614460",
    name: "Battulga",
    surname: "Enkhtur",
    email: "tugsking2002@gmail.com",
    registrationNumber: "МИ95091515",
    state: 4,
    date: Date.now(),
    id: 89,
  },
  {
    image: "BE",
    phone: "95614460",
    name: "Battulga",
    surname: "Enkhtur",
    email: "tugsking2002@gmail.com",
    registrationNumber: "МИ95091515",
    state: 4,
    date: Date.now(),
    id: 36,
  },
  {
    image: "BE",
    phone: "95614460",
    name: "Battulga",
    email: "tugsking2002@gmail.com",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 0,
    date: Date.now(),
    id: 15,
  },
  {
    image: "BE",
    name: "Battulga",
    email: "tugsking2002@gmail.com",
    phone: "95614460",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 0,
    date: Date.now(),
    id: 25,
  },
  {
    image: "BE",
    name: "Battulga",
    email: "tugsking2002@gmail.com",
    phone: "95614460",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 1,
    date: Date.now(),
    id: 34,
  },
  {
    image: "BE",
    name: "Battulga",
    phone: "95614460",
    email: "tugsking2002@gmail.com",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 2,
    date: Date.now(),
    id: 56,
  },
  {
    image: "BE",
    name: "Battulga",
    email: "tugsking2002@gmail.com",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 3,
    phone: "95614460",
    date: Date.now(),
    id: 67,
  },
  {
    image: "BE",
    name: "Battulga",
    email: "tugsking2002@gmail.com",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 5,
    date: Date.now(),
    phone: "95614460",
    id: 13,
  },
  {
    image: "BE",
    email: "tugsking2002@gmail.com",
    name: "Battulga",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 4,
    phone: "95614460",
    date: Date.now(),
    id: 54,
  },
  {
    image: "BE",
    name: "Battulga",
    email: "tugsking2002@gmail.com",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 4,
    phone: "95614460",
    date: Date.now(),
    id: 34,
  },
  {
    image: "BE",
    name: "Battulga",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    email: "tugsking2002@gmail.com",
    state: 0,
    date: Date.now(),
    phone: "95614460",
    id: 22,
  },
  {
    image: "BE",
    email: "tugsking2002@gmail.com",
    name: "Battulga",
    surname: "Enkhtur",
    registrationNumber: "МИ95091515",
    state: 6,
    phone: "95614460",
    id: 21,
    date: Date.now(),
  },
];
const items = [
  {
    key: RequestType.decide,
    label: "Шийдвэрлэх",
    title: "20",
  },
  {
    key: RequestType.saved,
    label: "Хадгалсан",
    title: "12",
    icon: InfoIcon,
  },
  {
    key: RequestType.putOnHold,
    label: "Хүлээлэгт оруулсан",
    title: "6",
  },
  {
    key: RequestType.migration,
    label: "Шилжилт хөдөлгөөн",
    title: "2",
  },
  {
    key: RequestType.decided,
    label: "Шийдвэрлэсэн",
  },
];
const TransictionsPage: React.FC = () => {
  const [form] = useAtom(atomProductForm);
  const [create, setCreate] = useState<boolean>(false);
  return (
    <div className={`flex flex-col gap-4`}>
      <FilterForm
        initialValues={{
          ...form,
        }}
      />
      <div className="w-full custom-ant-card-padding-remove">
        <Card className="custom-ant-card-padding-remove">
          <div className="p-4 pb-0">
            <InitTableHeader
              addButtonName="Шилжүүлэх"
              customHeaderTitle="Асруулагчдын шилжилт хөдөлгөөний түүх"
              setCreate={setCreate}
              toolbarItems={
                <div className="flex">
                  <ExportButton
                    onClick={() => {
                      exportFromTable(
                        ["Асруулагчдын шилжилт хөдөлгөөний түүх"],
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
            <All data={data} />
          </div>

          <CustomPagination />
        </Card>
      </div>
      {create && (
        <CreateService
          open={create || false}
          onCancel={() => setCreate?.(false)}
          // onFinish={() => {
          //   setCreate?.(false);
          //   refresh &&
          //     refresh({
          //       ...pageData,
          //       page: pageData.page ? pageData.page - 1 : 0,
          //     });
          // }}
          // details={details}
        />
      )}
    </div>
  );
};

export default TransictionsPage;
