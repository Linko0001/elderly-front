import {
  ArrowLeftOutlined,
  DownloadOutlined,
  SendOutlined,
} from "@ant-design/icons";
import { Button, Card, Flex } from "antd";
import { SendButton } from "components/button/action";
import { CardSelect } from "components/card-select";
import dayjs from "dayjs";
import { IoAddCircleOutline } from "react-icons/io5";

export const ReportDetailHeader = () => {
  return (
    <Card>
      <Flex align="center" justify="space-between" wrap="wrap" gap={12}>
        <Flex
          align="center"
          gap={16}
          className=" justify-between w-full 2xl:justify-normal 2xl:w-fit"
        >
          <Button
            size="large"
            className="flex items-center font-semibold"
            icon={<ArrowLeftOutlined rev={undefined} />}
          >
            Буцах
          </Button>
          <div className="font-semibold  text-base  text-gray-700">
            Худалдан авах ажиллагааны төлөвлөгөө
          </div>
        </Flex>
        <Flex
          align="center"
          gap={16}
          className=" justify-between w-full 2xl:justify-normal 2xl:w-fit"
        >
          <div>
            <span className="text-[#344054] text-base  font-medium">
              Төлөв :{" "}
            </span>{" "}
            <span className="text-base   text-[#F79009] font-medium">
              Тайлан оруулах хугацаа болсон
            </span>
          </div>
          <Flex align="center" gap={16}>
            <Button size="large" icon={<DownloadOutlined rev={undefined} />}>
              <span className="text-[#344054] font-semibold text-sm">
                Маяг татах
              </span>
            </Button>
            <Button type="primary" size="large" disabled>
              <span>Тайлан илгээх</span>
              <SendOutlined rev={undefined} />
            </Button>
          </Flex>
        </Flex>
      </Flex>
      <Flex align="center" className="mt-5 gap-4" wrap="wrap">
        <CardSelect
          label={"Он"}
          options={Array.from({ length: dayjs().year() - 1999 }, (_, i) => ({
            label: `${dayjs().year() - i}`,
            value: dayjs().year() - i,
          }))}
        />
        <CardSelect
          label={"Тайлант хугацаа"}
          options={Array.from({ length: dayjs().year() - 1999 }, (_, i) => ({
            label: `${dayjs().year() - i}`,
            value: dayjs().year() - i,
          }))}
        />
        <div className="text-base">
          <span className="text-gray-500">Мэдээллийн төрөл: </span>
          <span className=" font-medium text-gray-900 ">Тайлан</span>
        </div>
        <div className="text-base">
          <span className="text-gray-500">Давтамж: </span>
          <span className=" font-medium text-gray-900 ">Тайлан</span>
        </div>
        <div className="text-base">
          <span className="text-gray-500">Мэдээлэл оруулах хугацаа: </span>
          <span className=" font-medium text-gray-900 ">
            {dayjs().format("YYYY/MM/DD")}
          </span>
        </div>
      </Flex>
    </Card>
  );
};
