import { ProFormSelect } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Avatar, Input, Progress, Spin } from "antd";
import { ArrowCard, CustomDashboardCard, WhiteCard } from "components/card";
import { ITable } from "components/index";
import { FC, useMemo, useState } from "react";
import { BiDotsVertical } from "react-icons/bi";
import Dashboard from "service/dashboard";
import {
  CareCenterRequest,
  CarecenterReport,
  DashboardFilter,
} from "service/dashboard/types";
import file from "service/file";
import { calculatePercentage } from "utils/index";
import AreaPlot from "./areaplot";
import CustomBar from "./bar";
import ColumnCard from "./column";
import Donation from "./donation";
import Movement from "./movement";
import CustomPie from "./pie";
import Loader from "routes/components/loadable";
import { PageLoading } from "@ant-design/pro-layout";
import {
  MovementFindName,
  MovementStatusEnum,
} from "service/transictions/types";

const DashboardPage: FC = () => {
  const [filter, setFilter] = useState<DashboardFilter>({
    current: 0,
    pageSize: 10,
    year: "2023",
    care_center_id: 2,
  });

  const { data: detail, loading: detailLoading } = useRequest(
    async () =>
      await Dashboard.getCareCenter({
        ...filter,
        year: Number(filter.year),
      }),
    {
      refreshDeps: [filter],
      ready: !!filter.care_center_id,
    }
  );

  // const {
  //   data: orphanData,
  //   loading: orphanLoading,
  //   runAsync: getOrphanlist,
  // } = useRequest(Dashboard.getList, {
  //   manual: true,
  // });

  const careCenterDetail = detail?.care_center;

  // const pieData = careCenterDetail?.movements?.map((item) => ({
  //   name: MovementFindName(item?.status),
  //   count: item?.count,
  //   percent: item?.percent,
  // }));

  return (
    <div className="space-y-4 mt-4">
      {detailLoading ? (
        <PageLoading />
      ) : (
        <CustomDashboardCard
          loading={detailLoading}
          title="Асрамжийн газрын график үзүүлэлт"
          rightTop={
            <div className="flex items-center gap-4">
              <ProFormSelect
                name="care_center"
                placeholder={"Он"}
                debounceTime={200}
                initialValue={"2023"}
                options={[
                  { label: "2020", value: "2020" },
                  {
                    label: "2021",
                    value: "2021",
                  },
                  {
                    label: "2022",
                    value: "2022",
                  },
                  {
                    label: "2023",
                    value: "2023",
                  },
                  {
                    label: "2024",
                    value: "2024",
                  },
                ]}
                fieldProps={{
                  value: filter.year,
                  onChange(value) {
                    setFilter({
                      ...filter,
                      year: value,
                    });
                  },
                }}
              />
              {/* <ProFormSelect
                placeholder="Асрамжийн газар"
                name="care_center"
                showSearch
                debounceTime={200}
                initialValue={2}
                request={async ({ keyWords }) => {
                  const res = await getOrphanlist({
                    current: 1,
                    pageSize: 10,
                    query: keyWords,
                  });
                  return res.map((item) => {
                    return {
                      label: item.organization_name,
                      value: item.id,
                    };
                  });
                }}
                fieldProps={{
                  value: filter.care_center_id,
                  onChange(value) {
                    setFilter({
                      ...filter,
                      care_center_id: value,
                    });
                  },
                }}
              /> */}
            </div>
          }
        >
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <CustomDashboardCard
              title="Зардлын нормативын график"
              subTitle="Сүүлийн 1 жил"
              className="bg-white"
              rightTop={
                <div>
                  <BiDotsVertical size="20" />
                </div>
              }
              small
            >
              <AreaPlot />
            </CustomDashboardCard>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <CustomDashboardCard
                  title="Нийт үйлчлүүлэгч"
                  className="bg-white"
                  rightTop={<div className="mt-1">Сул орны тоо</div>}
                  small
                >
                  <div>
                    <div className="flex justify-between">
                      <p className="text-3xl font-semibold text-[#144E5A] m-0 p-0">
                        {careCenterDetail?.eldely?.current}{" "}
                        <span className=" text-gray-600 text-base font-medium">
                          /{careCenterDetail?.eldely?.total}
                        </span>
                      </p>
                      <p className=" text-3xl font-semibold text-[#DD695C] m-0 p-0">
                        {(careCenterDetail?.eldely?.total || 0) -
                          (careCenterDetail?.eldely?.current || 0)}
                      </p>
                    </div>
                    <Progress
                      percent={calculatePercentage(
                        careCenterDetail?.eldely?.current,
                        careCenterDetail?.eldely?.total
                      )}
                      showInfo={false}
                    />
                  </div>
                </CustomDashboardCard>
                <CustomDashboardCard
                  title="Хандив (сая.төг)"
                  className="bg-white"
                  small
                >
                  <Donation
                    cash_amount={careCenterDetail?.donation?.cash_amount || 0}
                    other_amount={careCenterDetail?.donation?.other_amount || 0}
                    amount={careCenterDetail?.donation?.amount || 0}
                    percent={careCenterDetail?.donation?.percent || 0}
                  />
                </CustomDashboardCard>
              </div>
              <div>
                <CustomDashboardCard
                  title="Асруулагчдын насны ангилал"
                  className="bg-white"
                  rightTop={
                    <div>
                      <BiDotsVertical size="20" />
                    </div>
                  }
                  small
                >
                  <div className="grid grid-cols-2 gap-4 w-full">
                    <div>
                      <CustomPie
                        data={
                          careCenterDetail?.eldely?.age_and_gender?.map(
                            (item) => ({
                              type: item.age_range,
                              value: item.count,
                            })
                          ) || []
                        }
                      />
                    </div>
                    <div>
                      <CustomBar />
                    </div>
                  </div>
                </CustomDashboardCard>
              </div>
            </div>
          </div>
          <div className=" grid grid-cols-1 xl:grid-cols-2 gap-4 mt-4">
            <div className="space-y-4">
              <CustomDashboardCard
                title="30% зарцуулалтын график"
                subTitle="Сүүлийн 1 жил"
                className="bg-white h-full"
                rightTop={
                  <div>
                    <BiDotsVertical size="20" />
                  </div>
                }
                small
              >
                <ColumnCard />
              </CustomDashboardCard>
            </div>
            <div className="space-y-4">
              <CustomDashboardCard
                title="Шилжилт хөдөлгөөн"
                className="bg-white"
                small
              >
                <Movement
                  data={[
                    {
                      title: "Шилжсэн",
                      value:
                        careCenterDetail && careCenterDetail.movements
                          ? careCenterDetail.movements.find(
                              (item) =>
                                item.status === MovementStatusEnum.moving
                            )?.count ?? 0
                          : 0,
                      change:
                        careCenterDetail && careCenterDetail.movements
                          ? careCenterDetail.movements.find(
                              (item) =>
                                item.status === MovementStatusEnum.moving
                            )?.percent ?? 0
                          : 0,
                      color: "#B37FEB",
                      key: "1",
                    },
                    {
                      title: "Сайн дур",
                      value:
                        careCenterDetail && careCenterDetail.movements
                          ? careCenterDetail.movements.find(
                              (item) =>
                                item.status === MovementStatusEnum.ownRequest
                            )?.count ?? 0
                          : 0,
                      change:
                        careCenterDetail && careCenterDetail.movements
                          ? careCenterDetail.movements.find(
                              (item) =>
                                item.status === MovementStatusEnum.ownRequest
                            )?.percent ?? 0
                          : 0,
                      color: "#69C0FF",
                      key: "2",
                    },
                    {
                      title: "Албадан гаргасан",
                      value:
                        careCenterDetail && careCenterDetail.movements
                          ? careCenterDetail.movements.find(
                              (item) => item.status === MovementStatusEnum.force
                            )?.count ?? 0
                          : 0,
                      change:
                        careCenterDetail && careCenterDetail.movements
                          ? careCenterDetail.movements.find(
                              (item) => item.status === MovementStatusEnum.force
                            )?.percent ?? 0
                          : 0,
                      color: "#95DE64",
                      key: "3",
                    },
                    {
                      title: "Нас барсан",
                      value:
                        careCenterDetail && careCenterDetail.movements
                          ? careCenterDetail.movements.find(
                              (item) => item.status === MovementStatusEnum.died
                            )?.count ?? 0
                          : 0,
                      change:
                        careCenterDetail && careCenterDetail.movements
                          ? careCenterDetail.movements.find(
                              (item) => item.status === MovementStatusEnum.died
                            )?.percent ?? 0
                          : 0,
                      color: "#FF7875",
                      key: "4",
                    },
                  ]}
                />
              </CustomDashboardCard>
              <div
                className="bg-white rounded-xl overflow-hidden"
                style={{
                  border: "1px solid #D0D5DD",
                }}
              >
                <div className="w-full flex items-start justify-between gap-4 p-4 ">
                  <div className="text-lg font-semibold">
                    Үйлчлүүлэгчдийн жагсаалт
                  </div>
                  <div>
                    <Input name="search" placeholder="Хайлт хийх" width={100} />
                  </div>
                </div>
                <div className=" overflow-x-auto">
                  <ITable<any>
                    create={false}
                    total={careCenterDetail?.list?.total || 0}
                    columns={[
                      {
                        title: "Овог",
                        width: 300,
                        dataIndex: "last_name",
                        render: (val: any, record: any) => {
                          return (
                            <div className="flex items-center gap-2">
                              <Avatar
                                shape="circle"
                                className="border"
                                size={25}
                                src={
                                  ["png", "jpg", "jpeg"].includes(
                                    record?.elderly?.profile?.extention
                                  )
                                    ? file.fileToUrl(
                                        record?.elderly?.profile?.physical_path
                                      )
                                    : "/images/avatr.webp"
                                }
                                alt="profile"
                              />

                              <div>{record.elderly?.last_name}</div>
                            </div>
                          );
                        },
                      },
                      {
                        title: "Нэр",
                        width: 200,

                        dataIndex: "first_name",
                        render: (_, record: any) => {
                          return (
                            <div className="flex items-center gap-2">
                              <div>{record.elderly?.first_name}</div>
                            </div>
                          );
                        },
                      },
                      {
                        title: "Регистрийн дугаар",
                        width: 300,

                        dataIndex: "rd",
                        render: (val: any, record: any) => {
                          return <div>{record.elderly?.rd}</div>;
                        },
                      },
                      {
                        // width: 300,
                        title: "Нас",
                        dataIndex: "care_center",
                        render: (_, record) => {
                          return <div>{record?.care_center?.age || 0}</div>;
                        },
                      },
                    ]}
                    loading={detailLoading}
                    dataSource={careCenterDetail?.list?.items || []}
                    // refresh={(values) => {
                    //   setFilter({
                    //     ...filter,
                    //     ...values,
                    //   });
                    // }}
                    form={filter}
                    setForm={setFilter}
                    // dataSource={[]}
                  />
                </div>
              </div>
            </div>
          </div>
        </CustomDashboardCard>
      )}
    </div>
  );
};

export default DashboardPage;
