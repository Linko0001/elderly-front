import { Avatar } from "antd";
import CheckIcon from "assets/icons/check_border.svg";
import { File } from "components/file";
import moment from "moment";
import { UserDetailListType } from "service/requested/types";

type MigrationType = {
  data?: UserDetailListType;
};

export const Migration: React.FC<MigrationType> = ({ data }) => {
  return (
    <div className="mt-5">
      <div>
        <div className="flex gap-3">
          <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
            <img src={CheckIcon} />
          </div>
          <div className="flex-col flex gap-1 items-start">
            <div className="font-medium">Бүртгэл үүслээ</div>
            <div>{moment(data?.created_at).format("YYYY-MM-DD HH:mm:ss")}</div>
          </div>
        </div>
        <div className="ml-16 flex-col flex gap-3 mt-3">
          <div className="flex gap-3">
            <div className="h-8 w-8 rounded-full bg-gray-200 flex items-center justify-center">
              ХУ
            </div>
            <div className="flex-col flex gap-1 items-start">
              <div className="font-medium">Б.Хулан</div>
              <div>БГД 2-р хорооны нийгмийн ажилтан</div>
            </div>
          </div>
          {/* <File
            size={data?.definition_governor[0]?.file_size || 0}
            file_name={data?.definition_governor[0]?.original_name || 0}
            path={data?.definition_governor[0]?.physical_path || 0}
          />
          <File
            path={data?.definition_governor[0]?.physical_path || 0}
            size={data?.definition_governor[0]?.file_size || 0}
            file_name={data?.definition_governor[0]?.original_name || 0}
          /> */}
        </div>
      </div>
    </div>
  );
};
