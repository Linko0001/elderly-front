import { Tag } from "antd";
import { AccreditationStatus } from "config";

export const AccreditationStatusTag = (status: number) => {
  switch (status) {
    case AccreditationStatus.Approved:
      return <Tag bordered={false} color="green" className="font-normal text-[14px]">Батлагдсан</Tag>;
    case AccreditationStatus.Temprary:
      return <Tag bordered={false} color="default" className="font-normal text-[14px]">Хадгалсан</Tag>;
    case AccreditationStatus.SentRequest:
      return <Tag bordered={false} color="cyan" className="font-normal text-[14px]">Хүсэлт илгээсэн</Tag>;
    case AccreditationStatus.Approved:
      return <Tag bordered={false} color="magenta" className="font-normal text-[14px]">Татгалзсан</Tag>;
    default:
      break;
  }
};

