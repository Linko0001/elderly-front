import { CloseOutlined } from "@ant-design/icons";
import { Button } from "antd";
import dayjs from "dayjs";
import { Notification } from "service/notification/type";

type Props = {
  data?: Notification[];
};

export const INotificationList = ({ data }: Props) => {
  return (
    <div className="w-full">
      {data?.map((el, key) => {
        // const url = file.fileToUrl(el.attachment?.physical_path || "");
        return (
          <div
            className="flex items-start gap-3  border-t  border-solid border-b-0 border-r-0 border-l-0 border-gray-200 hover:bg-primary-100 cursor-pointer p-4"
            key={key}
          >
            <CloseOutlined rev={undefined} />
            <div className="space-y-2 w-full">
              <div className="flex items-center justify-between">
                <div className="text-gray-700 font-semibold text-sm ">
                  ХХҮЕГ
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-xs text-gray-600 font-normal">
                    {dayjs(el.created_at).format("YYYY-MM-DD HH:mm:ss")}
                  </div>
                  {!el.is_seen && (
                    <div className="w-[10px] h-[10px] bg-primary-500 rounded-full " />
                  )}
                </div>
              </div>

              <div className={`text-gray-700 font-light `}>
                Хөдөлмөрийн аюулгүй байдал, эрүүл ахуйн сарын аян “Уур амьсгалын
                өөрчлөлтийн нөхцөлд эрүүл, аюулгүй хөдөлмөр эрхэлцгээе” уриан
                дор улс орон даяар өрнөж байна
              </div>

              <Button
                className=" text-primary-500 font-semibold text-sm p-0"
                type="link"
                href={"#"}
              >
                <span className="underline">Дэлгэрэнгүй</span>
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
