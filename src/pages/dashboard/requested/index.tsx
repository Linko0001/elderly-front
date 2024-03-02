import { ITable } from "components/table";
import React from "react";
import { useEffect, useState } from "react";
import { useRequest } from "ahooks";
import { Avatar, Card, Tag, Tooltip, notification } from "antd";
import InitTableHeader from "components/table-header";
import { FilterForm } from "components/index";
import { useAtom } from "jotai";
import {
  FilterBeedbackButton,
  FilterFeedbackline,
  RequestItem,
} from "service/requested/types";
import { ProFormRadio } from "@ant-design/pro-form";
import { DetailService } from "./actions/detail";
import Approve from "assets/icons/approve.png";
import { IoMdClose } from "react-icons/io";
import { MdAccessTime } from "react-icons/md";
import { CancelModal } from "./actions/modals/cancel";
import workers from "service/workers";
import { WaitModal } from "./actions/modals/wait";
import { ApproveModal } from "./actions/modals/approve";
import requested from "service/requested";
import { atomWorkersForm } from "utils/store";
import dayjs from "dayjs";
import { ElderlyWaitStatus } from "config";
import file from "service/file";

const DeceasedCitizensPage: React.FC = () => {
  const [form, setForm] = useAtom(atomWorkersForm);
  const [closeAction, setCloseAction] = useState<RequestItem>();
  const [waitAction, setWaitAction] = useState<RequestItem>();
  const [approveAction, setApproveAction] = useState<RequestItem>();
  console.log(closeAction, "esit");
  const [feedBackTab, setfeedBackTab] = useState<any>(FilterFeedbackline.Come);
  const list = useRequest(requested.getRequested, {
    manual: true,
    onSuccess: (hello) => {
      console.log(hello, "hello");
    },
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const Color = {
    1: "#FFFAEB",
    2: "#1890FF",
    3: "#FFFAEB",
    4: "#50A1FF",
  };
  const run = (values?: any) => {
    list.run({
      ...form,
      ...values,
    });
  };

  useEffect(() => {
    run();
  }, [form]);

  const feedBackButtons: FilterBeedbackButton[] = [
    {
      value: FilterFeedbackline.Come,
      label: "Ирсэн хүсэлтүүд",
    },
    {
      value: FilterFeedbackline.Send,
      label: "Илгээсэн хүсэлтүүд",
    },
  ];

  return (
    <div className="flex flex-col gap-4">
      <FilterForm
        initialValues={{
          ...form,
        }}
        hideFilters
        others={
          <>
            <ProFormRadio.Group
              name={"feedback"}
              radioType="button"
              fieldProps={{
                size: "large",
                value: feedBackTab,
                onChange: (e) => {
                  setfeedBackTab(e.target.value);
                },
              }}
              options={feedBackButtons?.map((el) => ({
                ...el,
                onChange: (e) => {
                  setfeedBackTab(e);
                },
              }))}
              initialValue={FilterFeedbackline.Come}
            />
          </>
        }
      />
      <Card className="custom-ant-card-padding-remove">
        <div className="p-4 pb-0">
          <InitTableHeader
            customHeaderTitle="Ирсэн хүсэлтийн жагсаалт"
            hideCreate
            refresh={() => list.run({ ...form })}
            hideFormFilter={true}
          />
        </div>
        <ITable<RequestItem>
          scroll={{ x: 1000 }}
          dataSource={list?.data?.items ?? []}
          total={list.data?.total}
          loading={list.loading}
          actionWidth={180}
          form={form}
          setForm={setForm}
          columns={[
            {
              dataIndex: ["profile", "physical_path"],
              title: "",
              align: "center",
              width: 40,
              render: (_value, record) => (
                <Avatar
                  shape="circle"
                  size={25}
                  src={file.fileToUrl(record?.profile.physical_path ?? "")}
                />
              ),
            },
            {
              dataIndex: "first_name",
              title: "Овог",
              align: "left",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal flex text-center">
                  {record?.last_name ? record?.last_name : "-"}
                </span>
              ),
            },
            {
              dataIndex: "last_name",
              title: "Нэр",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.first_name ? record?.first_name : "-"}
                </span>
              ),
            },
            {
              dataIndex: "rd",
              title: "Регистрийн дугаар",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.rd ? record?.rd : "-"}
                </span>
              ),
            },
            {
              dataIndex: "age",
              title: "Нас",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.age ? record?.age : "-"}
                </span>
              ),
            },
            {
              dataIndex: ["city", "name"],
              title: "Хаанаас ирсэн",
              render: (value) => (
                <div className="flex gap-2 items-center">
                  <Avatar shape="circle" size={20} src={"/svg/vector.svg"} />
                  <span className="text-xs text-[#475467] font-normal">
                    {value}
                  </span>
                </div>
              ),
            },
            {
              dataIndex: "gender",
              title: "Хүйс",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.gender ?? record.gender === 0 ? "Эр" : "Эм"}
                </span>
              ),
            },
            {
              dataIndex: "email",
              title: "Төрсөн огноо",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {dayjs(record?.created_at ? record?.created_at : "-").format(
                    "YYYY-MM-DD"
                  )}
                </span>
              ),
            },
            {
              dataIndex: "phone",
              title: "Боловсрол",
              render: (_, record) => (
                <span className="text-xs text-[#475467] font-normal">
                  {record?.education ? record?.education : "-"}
                </span>
              ),
            },
            {
              dataIndex: "position",
              title: "Төлөв",
              render: (_, record) => (
                <Tag
                  color={
                    (Color as { [key: string]: string })[
                      record.status ? record.status : 1
                    ]
                  }
                >
                  <span className="text-xs text-[#B54708] font-normal">
                    {
                      (ElderlyWaitStatus as { [key: string]: string })[
                        record?.status ? record?.status : 1
                      ]
                    }
                  </span>
                </Tag>
              ),
            },
          ]}
          setCloseModal={(record) => {
            setCloseAction(record);
          }}
          setWaitModal={(record) => {
            setWaitAction(record);
          }}
          setApproveModal={(record) => {
            setApproveAction(record);
          }}
          DetailComponent={DetailService}
          customActions={(record) => {
            return (
              <div className="flex items-center gap-4">
                <Tooltip title="Татгалзах">
                  <IoMdClose
                    size={21}
                    color="red"
                    onClick={() => {
                      setCloseAction(record);
                    }}
                  />
                </Tooltip>
                <Tooltip title="Хүлээлгэх">
                  <MdAccessTime
                    size={21}
                    color="#F79009"
                    onClick={() => {
                      setWaitAction(record);
                    }}
                  />
                </Tooltip>
                <Tooltip title="Зөвшөөрөх">
                  <img src={Approve} onClick={() => setApproveAction(record)} />
                </Tooltip>
              </div>
            );
          }}
        />
        <CancelModal
          data={closeAction}
          onCancel={() => setCloseAction(undefined)}
          onFinish={async () => {
            run();
            setCloseAction(undefined);
          }}
        />

        <WaitModal
          data={waitAction}
          onCancel={() => setWaitAction(undefined)}
          onFinish={async () => {
            run();
            setWaitAction(undefined);
          }}
        />

        <ApproveModal
          data={approveAction}
          onCancel={() => setApproveAction(undefined)}
          onFinish={async () => {
            run();
            setApproveAction(undefined);
          }}
        />
      </Card>
    </div>
  );
};

export default DeceasedCitizensPage;
