import { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Avatar, Card, notification } from "antd";
import dayjs from "dayjs";
import { useAtom } from "jotai";
import React, { useEffect, useRef, useState } from "react";
import careInformation from "service/care-information";
import file from "service/file";
import { Elderlys } from "service/requested/types";
import { atomWorkersForm } from "utils/store";

type DocumentsType = {
  data?: Elderlys;
};

const ActiveDevPlan: React.FC<DocumentsType> = ({ data }) => {
  const list = useRequest(careInformation.getDPList, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const run = () => {
    list.run(data?.id || 0);
  };

  useEffect(() => {
    run();
  }, [data?.id]);

  return (
    <div>
      <div className="flex flex-col gap-3">
        {list.data?.map((item, index) => {
          return (
            <Card
              className="bg-[#F5F8F8] rounded-2xl flex flex-col justify-between w-full"
              key={index}
            >
              <div className="text-base font-medium">{item?.structure}</div>
              <div className="text-sm font-normal text-gray-600 mb-5">
                {item?.duration} сарын хугацаанд
              </div>
              <div className="overflow-x-auto">
                <div className="flex gap-2 w-full">
                  {item?.elderly_dps?.map((item, index) => (
                    <div
                      className="bg-[#ffffff] px-6 py-1 pb-5 rounded-2xl min-w-[250px]"
                      key={`dp-${index}`}
                    >
                      <p className="text-sm font-normal text-gray-600 pt-1">
                        {dayjs(item?.created_employee?.updated_at).format(
                          "YYYY-MM-DD HH:mm"
                        )}
                      </p>
                      <div className="flex gap-2 items-center mb-3">
                        <Avatar
                          shape="circle"
                          size={30}
                          src={file.fileToUrl(
                            item?.created_employee?.profile?.physical_path ||
                              "AS"
                          )}
                          className="flex items-center"
                        />
                        <div className="flex flex-col m-0 p-0 ">
                          <p className="m-0 p-0 text-sm font-semibold">
                            {item?.created_employee?.first_name}
                          </p>
                          <p className="m-0 p-0 text-xs font-normal">
                            {item?.created_employee?.position}
                          </p>
                        </div>
                      </div>
                      <div className="text-gray-700 text-sm font-medium ml-1">
                        {item?.description}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
};

export default ActiveDevPlan;
