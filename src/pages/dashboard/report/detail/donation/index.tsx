import { Button, Card, Flex } from "antd";
import { Profile } from "components/profile";
import { ITable } from "components/table";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { reportDetailForm } from "../../store";
import InitTableHeader from "components/table-header";
import { EditOutlined } from "@ant-design/icons";
import EditIcon from "assets/icons/edit-05.svg";

export const DonationList = () => {
  const [form] = useAtom(reportDetailForm);
  const data: any[] = [];
  return (
    <div className="space-y-6 mt-6">
      <Card>
        <InitTableHeader
          customHeaderTitle={"Хандивын бүрдүүлэлт"}
          search={""}
          hideCreate
          actions={
            <Button
              size="large"
              className="items-center flex "
              icon={<img src={EditIcon} />}
            >
              Засах
            </Button>
          }
        />
        <ITable<any>
          columns={[
            {
              title: "Хандивлагчийн нэр",
            },
            {
              title: "Хандивлагчийн төрөл",
            },
            {
              title: "Хандив илгээсэн данс",
            },
            {
              title: "Хандивын дүн",
            },
            {
              title: "Имэйл",
            },
            {
              title: "Хүлээн авсан огноо",
            },
            {
              title: "Бүртгэсэн ажилтан",
              dataIndex: "created_user",
              render: (_, record) => <Profile user={record?.created_user} />,
            },
            {
              title: "Бүртгэсэн огноо",
              dataIndex: "created_at",
              renderText: (value) => dayjs(value).format("YYYY-MM-DD"),
            },
          ]}
          dataSource={[]}
          scroll={{
            x: "max-content",
          }}
          hideAction
        />
      </Card>
      <Card>
        <InitTableHeader
          customHeaderTitle={"Хандивын зарцуулалт"}
          search={""}
          hideCreate
          actions={
            <Button
              size="large"
              className="items-center flex "
              icon={<img src={EditIcon} />}
            >
              Засах
            </Button>
          }
        />
        <ITable<any>
          columns={[
            {
              title: "Зарлага хүлээн авсан банк",
            },
            {
              title: "Зарлага хүлээн авсан данс",
            },
            {
              title: "Гүйлгээний дүн",
            },
            {
              title: "Зориулалт",
            },
            {
              title: "Шилжүүлсэн огноо",
            },

            {
              title: "Бүртгэсэн ажилтан",
              dataIndex: "created_user",
              render: (_, record) => <Profile user={record?.created_user} />,
            },
            {
              title: "Бүртгэсэн огноо",
              dataIndex: "created_at",
              renderText: (value) => dayjs(value).format("YYYY-MM-DD"),
            },
          ]}
          dataSource={[]}
          scroll={{
            x: "max-content",
          }}
          hideAction
        />
      </Card>
    </div>
  );
};
