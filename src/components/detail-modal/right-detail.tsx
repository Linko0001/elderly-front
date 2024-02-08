import { Avatar, Card, Tabs } from "antd";
import dayjs from "dayjs";
import React from "react";
import { WorkerList } from "service/workers/type";

const RightDetail: React.FC<any> = ({ data, items }) => {
  const color = "#146135";
  const avatar = "AA";
  const onChange = (key: number) => {
    console.log(key);
  };
  return (
    <Card>
      <Tabs defaultActiveKey="1" items={items} onChange={onChange} />
    </Card>
  );
};

export default RightDetail;
