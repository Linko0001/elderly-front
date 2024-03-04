import { CloudDownloadOutlined } from "@ant-design/icons";
import { Button, Modal } from "antd";
import PowerIcon from "assets/icons/powerpoint.svg";
import { useState } from "react";
import { AiOutlineEye } from "react-icons/ai";
import { FaArrowLeft } from "react-icons/fa";
import { Link } from "react-router-dom";
import file from "service/file";
import { Documents, Elderlys } from "service/requested/types";
import { formatMB } from "utils/index";
type DocumentsType = {
  data?: Elderlys;
};

interface DocumentList {
  name?: String;
  size?: number;
  path?: String;
}

export const HealthConditionDocument: React.FC<DocumentsType> = ({ data }) => {
  const [isFileOpen, setFileOpen] = useState<any | undefined>(undefined);
  const documentList = data?.laboratory_tests?.map((value) => {
    return {
      name: value?.laboratory_test?.name,
      size: value?.files[0]?.file_size,
      path: value?.files[0]?.physical_path,
    };
  });

  return (
    <div className="mt-5">
      {documentList?.map((value, key) => {
        return (
          <div
            key={key}
            className="text-gray-700 p-4 flex items-center justify-between"
            style={{ borderBottom: "1px solid #EAECF0" }}
          >
            <div className="flex gap-3 items-center">
              <img src={PowerIcon} alt="power_point" />
              <div className="flex flex-col gap-1">
                <div className="font-bold text-base">{value?.name}</div>
                <div>
                  Хэмжээ
                  <span className="font-bold ml-1">
                    {formatMB(value?.size, 2)}
                  </span>
                </div>
              </div>
            </div>
            <div className="flex gap-2 items-center">
              <div className="p-4 cursor-pointer">
                <AiOutlineEye
                  size={20}
                  className={" text-gray-700"}
                  onClick={() => setFileOpen(value)}
                />
              </div>
              <Link
                to={file.fileToUrl(value?.path as string)}
                className="p-4 cursor-pointer  text-gray-700"
                target="blank"
                download
              >
                <CloudDownloadOutlined
                  style={{
                    fontSize: 20,
                  }}
                  rev={undefined}
                />
              </Link>
            </div>
          </div>
        );
      })}
      {isFileOpen && (
        <Modal
          title={
            <div className="p-6">
              <div className="font-semibold">{isFileOpen?.name}</div>
            </div>
          }
          open={isFileOpen}
          width={1144}
          onCancel={() => setFileOpen(undefined)}
          footer={
            <div
              className="flex items-center gap-2 p-6 justify-end"
              style={{ borderTop: "1px solid #D0D5DD" }}
            >
              <Button
                icon={
                  <FaArrowLeft
                    accentHeight={11.67}
                    color="#344054"
                    size={12}
                    className="mx-2"
                  />
                }
                title="Буцах"
                onClick={() => setFileOpen(undefined)}
              />
              <Button
                icon={
                  <CloudDownloadOutlined
                    style={{
                      fontSize: 20,
                    }}
                    rev={undefined}
                  />
                }
                title="Татах"
              />
            </div>
          }
        >
          <div className="bg-[#F0F2F5] pt-5">
            <iframe
              style={{ border: "none" }}
              src={file.fileToUrl(isFileOpen?.path)}
              width={1050}
              height={850}
              className="mx-12"
            ></iframe>
          </div>
        </Modal>
      )}
    </div>
  );
};
