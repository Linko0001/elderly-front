import { Avatar, Card, Tabs } from "antd";
import dayjs from "dayjs";
import React from "react";
import { WorkerList } from "service/workers/type";

const RightDetail: React.FC<any> = ({ data, items }) => {
  return (
    <Card>
      <Tabs defaultActiveKey="1" items={items} onChange={() => {}} />
    </Card>
  );
};

export default RightDetail;
