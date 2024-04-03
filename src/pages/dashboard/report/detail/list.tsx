import { SendOutlined } from "@ant-design/icons";
import { Button, Card, Flex } from "antd";
import { ITable } from "components/table";
import { ReportDetailEmpty } from "./empty";

export const ReportDetailList = () => {
  const data: any[] = [];
  return (
    <Card
      className="mt-6"
      title={
        <div className=" font-bold text-base text-scale-700">
          Худалдан авах ажиллагааны тайлан
        </div>
      }
      extra={
        <Flex align="center" gap={12} className="my-[20px]">
          <Button size="large">Шинэчлэх</Button>
          <Button type="primary" size="large">
            Тайлан илгээх <SendOutlined rev={undefined} />
          </Button>
        </Flex>
      }
    >
      {data.length === 0 && <ReportDetailEmpty />}
      {data.length > 0 && <ITable<any> columns={[]} dataSource={data || []} />}
    </Card>
  );
};
