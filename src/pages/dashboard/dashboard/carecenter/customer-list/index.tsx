import { ProFormText } from "@ant-design/pro-form";
import { Avatar } from "antd";
import { CustomDashboardCard } from "components/card";
import { ITable } from "components/table";
import { IoSearchOutline } from "react-icons/io5";
import { Elderly } from "service/care-information/types";
import file from "service/file";
import { PaginationResponse } from "types";

type Props = {
  data?: PaginationResponse<Elderly>;
  loading?: boolean;
};
export const CustomerList = ({ data, loading }: Props) => {
  return (
    <CustomDashboardCard
      title="Үйлчлүүлэгчдийн жагсаалт"
      className=" bg-white "
      rightTop={
        <ProFormText
          placeholder={"Овог, нэр, регистрийн дугаар"}
          fieldProps={{
            addonBefore: <IoSearchOutline />,
          }}
        />
      }
    >
      <ITable<any>
        create={false}
        total={data?.total || 0}
        columns={[
          {
            title: "Овог",
            dataIndex: "last_name",
            render: (val: any, record) => {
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
            dataIndex: "rd",
            render: (val: any, record: any) => {
              return <div>{record.elderly?.rd}</div>;
            },
          },
          {
            title: "Бүртгэлтэй асрамжийн газар",
            dataIndex: "care_center",
            render: (_, record) => {
              return <div>{record?.care_center?.organization_name}</div>;
            },
          },
        ]}
        loading={loading}
        hideAction
        scroll={{
          x: "max-content",
        }}
        dataSource={data?.items || []}
      />
    </CustomDashboardCard>
  );
};
