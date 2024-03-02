// import { ElderlyInterface } from "service/social-worker/customer/type";
import PowerIcon from "assets/icons/powerpoint.svg";
import { formatMB } from "utils/index";
import EyeIcon from "assets/icons/eye.svg";
// import DownloadIcon from "assets/government/icons/download_cloud.svg";
import { Link } from "react-router-dom";
import { ExportButton } from "components/index";
import { exportFromTable } from "utils/export";
import { CloudDownloadOutlined } from "@ant-design/icons";
import { UserDetailListType } from "service/requested/types";
import { AiOutlineEye } from "react-icons/ai";
import { useState } from "react";
import { Button, Modal } from "antd";
import { FaArrowLeft } from "react-icons/fa";
import file from "service/file";
type DocumentsType = {
  data?: UserDetailListType;
};

interface DocumentList {
  name?: String;
  size?: number;
  path?: String;
}
export const CreatedDocument: React.FC<DocumentsType> = ({ data }) => {
  const [isFileOpen, setFileOpen] = useState<any | undefined>(undefined);
  const documentList = [
    {
      name: "Асрамжийн газрын хөнгөлөлттэй эсэх лавлагаа",
      size: data?.documents?.care_center_discount_inquiry[0].file_size,
      path: data?.documents?.care_center_discount_inquiry[0].physical_path,
    },
    {
      name: "Асрамжийн газарт асруулахыг хүссэн өргөдөл",
      size: data?.documents?.care_request[0].file_size,
      path: data?.documents?.care_request[0].physical_path,
    },
    {
      name: "Асруулагчийн иргэний үнэмлэх",
      size: data?.documents?.identity_card[0].file_size,
      path: data?.documents?.identity_card[0].physical_path,
    },
    {
      name: "Даатгалын хөнгөлөлттэй эсэх лавлагаа",
      size: data?.documents?.insurance_discounts_inquiry[0].file_size,
      path: data?.documents?.insurance_discounts_inquiry[0].physical_path,
    },
    {
      name: "Эрүүл мэндийн даатгалын дэвтэр",
      size: data?.documents?.insurance_notebook[0].file_size,
      path: data?.documents?.insurance_notebook[0].physical_path,
    },
    {
      name: "Хөгжлийн бэрхшээлтэй эсэх лавлагаа",
      size: data?.documents?.is_disability_inquiry[0].file_size,
      path: data?.documents?.is_disability_inquiry[0].physical_path,
    },
    {
      name: "Гэрлэлт цуцалсан эсэх лавлагаа",
      size: data?.documents?.is_divorce_inquiry[0].file_size,
      path: data?.documents?.is_divorce_inquiry[0].physical_path,
    },
    {
      name: "Үр хүүхэдтэй эсэх лавлагаа",
      size: data?.documents?.is_have_children_inquiry[0].file_size,
      path: data?.documents?.is_have_children_inquiry[0].physical_path,
    },
    {
      name: "Ах дүүтэй эсэх лавлагаа",
      size: data?.documents?.is_have_sibling_inquiry[0].file_size,
      path: data?.documents?.is_have_sibling_inquiry[0].physical_path,
    },
    {
      name: "Гэрлэсэн эсэх лавлагаа",
      size: data?.documents?.is_married_inquiry[0].file_size,
      path: data?.documents?.is_married_inquiry[0].physical_path,
    },
    {
      name: "Тэтгэвэр авдаг эсэх лавлагаа",
      size: data?.documents?.is_pension_inquiry[0].file_size,
      path: data?.documents?.is_pension_inquiry[0].physical_path,
    },
    {
      name: "Тэтгэвэрийн зээлтэй эсэх лавлагаа",
      size: data?.documents?.pension_loan[0].file_size,
      path: data?.documents?.pension_loan[0].physical_path,
    },
    {
      name: "Эд хөрөнгийн лавлагаа",
      size: data?.documents?.property_inquiry[0].file_size,
      path: data?.documents?.property_inquiry[0].physical_path,
    },
  ];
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
                  Хэмжээ{" "}
                  <span className="font-bold">{formatMB(value?.size, 2)}</span>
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
                to={file.fileToUrl(value?.path)}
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
