import { ProFormRadio } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Avatar, Card, Tooltip, notification } from "antd";
import Approve from "assets/icons/approve.png";
import { ExportButton, FilterForm, ITable } from "components/index";
import InitTableHeader from "components/table-header";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { FC, useEffect, useState } from "react";
import careInformation from "service/care-information";
import {
  ElderlyList,
  FilterServecingline,
  FilterServicingButton,
} from "service/care-information/types";
import file from "service/file";
import { exportFromTable } from "utils/export";
import { atomWorkersForm } from "../../../utils/store";
import { DetailService } from "./actions/detail";
import { ApproveModal } from "./modals/approve";

const CareInformation: FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [approveAction, setApproveAction] = useState<ElderlyList>();
  const list = useRequest(careInformation.getElderlyList, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const [tab, setTab] = useState<any>(FilterServecingline.Serving);

  const servicingButtons: FilterServicingButton[] = [
    {
      value: FilterServecingline.Serving,
      label: "Үйлчлүүлж байгаа",
    },
    {
      value: FilterServecingline.Waiting,
      label: "Хүлээлэгт байгаа",
    },
  ];

  const run = (tab: number) => {
    list.run({
      ...form,
      status: tab === FilterServecingline.Waiting ? 4 : 6,
    });
  };

  useEffect(() => {
    run(tab);
  }, [form, tab]);

  return (
    <div className="flex flex-col gap-4">
      <FilterForm
        initialValues={{
          ...form,
        }}
        setselecteddate={setForm}
        customHeadFilters={
          <ProFormRadio.Group
            name={"serviceLine"}
            radioType="button"
            fieldProps={{
              size: "large",
              value: tab,
              onChange: (e) => {
                setTab(e.target.value);
              },
            }}
            options={servicingButtons?.map((el) => ({
              ...el,
              onChange: (e) => {
                setTab(e);
              },
            }))}
            initialValue={FilterServecingline.Serving}
          />
        }
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            customHeaderTitle="Үйлчлүүлэгчдийн жагсаалт"
            refresh={() => list.run({ ...form, status: tab })}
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
        <ITable<ElderlyList>
          scroll={{ x: 1300 }}
          dataSource={list?.data?.items ?? []}
          total={list.data?.total}
          loading={list.loading}
          actionWidth={100}
          form={form}
          setForm={setForm}
          refresh={(values) => list.run({ ...form, ...values })}
          columns={[
            {
              dataIndex: ["elderly", "profile", "physical_path"],
              title: "",
              align: "center",
              width: 40,
              render: (_, record) => (
                <Avatar
                  shape="circle"
                  size={25}
                  src={file.fileToUrl(
                    record?.elderly?.profile?.physical_path || "AS"
                  )}
                />
              ),
            },
            {
              dataIndex: ["elderly", "family_name"],
              title: "Ургийн овог",
              align: "left",
              render: (value) => (
                <div className="flex gap-2">
                  <span className="text-xs text-[#475467] font-normal">
                    {value || "-"}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: ["elderly", "last_name"],
              title: "Овог",
              align: "left",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "first_name"],
              title: "Нэр",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal flex text-center">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "rd"],
              title: "Регистрийн дугаар",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "age"],
              title: "Нас",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
            {
              dataIndex: "elderly",
              title: "Хүйс",
              align: "center",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.elderly?.gender === 0 ? "Эр" : "Эм"}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "birth_date"],
              title: "Төрсөн огноо",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {dayjs(record?.elderly?.updated_at).format("YYYY-MM-DD")}
                </span>
              ),
            },
            {
              dataIndex: ["elderly", "education"],
              title: "Боловсрол",
              render: (value) => (
                <span className="text-xs text-[#475467] font-normal">
                  {value || "-"}
                </span>
              ),
            },
          ]}
          DetailComponent={DetailService}
          customActions={(record) =>
            tab === FilterServecingline.Waiting && (
              <div className="flex items-center gap-4">
                <Tooltip title="Зөвшөөрөх">
                  <img src={Approve} onClick={() => setApproveAction(record)} />
                </Tooltip>
              </div>
            )
          }
          setApproveModal={(record) => {
            setApproveAction(record);
          }}
        />
        <ApproveModal
          data={approveAction}
          onCancel={() => setApproveAction(undefined)}
          onFinish={async () => {
            run(tab);
            setApproveAction(undefined);
          }}
        />
      </Card>
    </div>
  );
};

export default CareInformation;
