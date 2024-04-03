import { FileExcelFilled } from "@ant-design/icons";
import { Button } from "antd";
import EmptyIcon from "assets/icons/empty.png";
import { useState } from "react";
import { Create } from "./create";

export const ReportDetailEmpty = () => {
  const [create, setCreate] = useState(false);
  return (
    <>
      <div className="py-10 text-center space-y-2">
        <img src={EmptyIcon} width={152} />
        <div className="text-gray-900 font-semibold text-base">
          Хоосон байна
        </div>
        <Button type="primary" size="large" onClick={() => setCreate(true)}>
          <FileExcelFilled rev={undefined} /> Файл үүсгэх
        </Button>
      </div>

      {/* Modals */}
      <Create
        open={create}
        onCancel={() => setCreate(false)}
        onFinish={() => setCreate(false)}
      />
    </>
  );
};
