import { Card } from "antd";
import { Profile } from "components/profile";
import { ITable } from "components/table";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import { reportDetailForm } from "../../store";

export const NormativeExpenseList = () => {
  const [form] = useAtom(reportDetailForm);
  const data: any[] = [];
  return (
    <Card
      className="mt-6"
      title={
        <div className=" font-bold text-base text-scale-700">
          Норматив зардлын дэлгэрэнгүй
        </div>
      }
    >
      <ITable<any>
        columns={[
          {
            title: "Норматив зардлын төрөл",
          },
          {
            title: "Нийт",
          },
          {
            title: "Тайлбар",
          },
          {
            title: "Бүртгэсэн ажилтан",
            dataIndex: "created_user",
            render: (_, record) => <Profile user={record?.created_user} />,
          },
          {
            title: "Тушаал",
          },
          {
            title: "Гэрээ",
          },
          {
            title: "Хурлын тэмдэглэл",
          },
          {
            title: "Зөвлөмж",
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
  );
};
