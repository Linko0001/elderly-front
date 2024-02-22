import { ITable } from "components/table";
import React from "react";
import { useEffect, useState } from "react";
import { useDebounceFn } from "ahooks";
import { Card, Tooltip } from "antd";
import InitTableHeader from "components/table-header";
import { FilterForm } from "components/index";
import {
  FamilyName,
  FirstName,
  Gender,
  LastName,
  RegisterID,
} from "../report/column";
import { useAtom } from "jotai";
import { atomProductForm } from "../products/store";
import {
  FilterBeedbackButton,
  FilterFeedbackline,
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

const DeceasedCitizensPage: React.FC = () => {
  const [form] = useAtom(atomProductForm);
  const [data, setData] = useState<any>();
  const [closeAction, setCloseAction] = useState<Object | null>(null);
  const [approveAction, setApproveAction] = useState<Object | null>(null);
  const [waitAction, setWaitAction] = useState<Object | null>(null);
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

  const [feedBackTab, setfeedBackTab] = useState<any>(FilterFeedbackline.Come);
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
            hideFormFilter={true}
          />
        </div>
        <ITable<any>
          scroll={{ x: 1600 }}
          dataSource={data}
          // loading={list.loading}
          total={data?.length}
          actionWidth={120}
          // refresh={(values) => run(values)}
          columns={[
            FamilyName,
            LastName,
            FirstName,
            RegisterID,
            {
              width: 100,
              dataIndex: "list_order",
              title: "Хаанаас ирсэн",
            },
            Gender,
            {
              width: 100,
              dataIndex: "list_order",
              title: "Ирсэн огноо",
            },
            {
              width: 130,
              dataIndex: "list_order",
              title: "Боловсрол",
            },
          ]}
          setCloseModal={(record: Object) => {
            setCloseAction(record);
          }}
          setWaitModal={(record: Object) => {
            setWaitAction(record);
          }}
          setApproveModal={(record: Object) => {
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
                    onClick={() => setCloseAction(record)}
                  />
                </Tooltip>
                <Tooltip title="Хүлээлгэх">
                  <MdAccessTime
                    size={21}
                    color="#F79009"
                    onClick={() => setWaitAction(record)}
                  />
                </Tooltip>
                <Tooltip title="Зөвшөөрөх">
                  <img src={Approve} onClick={() => setApproveAction(record)} />
                </Tooltip>
              </div>
            );
          }}
        />
        {closeAction !== null && (
          <div>
            <CancelModal
              onDone={() => setCloseAction(null)}
              onCancel={() => setCloseAction(null)}
              open={true}
              onRequest={async (values) => {
                return workers.updateWorkers(
                  {
                    ...closeAction,
                  },
                  values
                );
              }}
            />
          </div>
        )}
        {waitAction !== null && (
          <div>
            <WaitModal
              onDone={() => setWaitAction(null)}
              onCancel={() => setWaitAction(null)}
              open={true}
              onRequest={async (values) => {
                return workers.updateWorkers(
                  {
                    ...waitAction,
                  },
                  values
                );
              }}
            />
          </div>
        )}
        {approveAction !== null && (
          <div>
            <ApproveModal
              onDone={() => setApproveAction(null)}
              onCancel={() => setApproveAction(null)}
              open={true}
              onRequest={async (values) => {
                return workers.updateWorkers(
                  {
                    ...waitAction,
                  },
                  values
                );
              }}
            />
          </div>
        )}
      </Card>
    </div>
  );
};

export default DeceasedCitizensPage;
