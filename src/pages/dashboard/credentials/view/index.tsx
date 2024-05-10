import { LinkOutlined } from "@ant-design/icons";
import { useRequest } from "ahooks";
import {
  Button,
  Card,
  Col,
  Descriptions,
  Flex,
  Row,
  Spin,
  notification,
} from "antd";
import { UploadButton } from "components/index";
import React, { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import accreditation from "service/accreditation";
import file from "service/file";
import { useNavigate } from "react-router-dom";

const AccreditationView: React.FC = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const goToCredentialsView = () => {
    navigate("/asramj/dashboard/credentials/view");
  };
  const accreditationData = useRequest(accreditation.get, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  useEffect(() => {
    if (id) {
      accreditationData.run(parseInt(id));
    }
  }, [id]);

  const getLink = (filePath: string) => {
    return (
      <Link target="_blank" to={file.fileToUrl(filePath || "")}>
        <LinkOutlined rev={undefined} className="mr-1" />
        Холбоос
      </Link>
    );
  };

  return (
    <div>
      {accreditationData.loading ? (
        <Flex align="center" justify="center">
          <Spin />
        </Flex>
      ) : (
        <>
          {/* <Button className="mt-5" onClick={goToCredentialsView}>
            Буцах
          </Button> */}
          <Card className="mt-5">
            <span className="text-[20px] font-semibold">
              Магадлан итгэмжлэх хүсэлтийн маягт
            </span>

            <Descriptions bordered column={2} size="small">
              <Descriptions.Item>
                Магадлан итгэмжлэлд орохыг хүссэн албан бичиг
              </Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.letter_of_request[0].physical_path ||
                    ""
                )}
              </Descriptions.Item>

              <Descriptions.Item>
                Ажилтан, албан хаагчдын дэлгэрэнгүй анкет
              </Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.resumes_of_employees[0]
                    .physical_path || ""
                )}
              </Descriptions.Item>

              <Descriptions.Item>Байгууллагын танилцуулга</Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.company_profile[0].physical_path ||
                    ""
                )}
              </Descriptions.Item>

              <Descriptions.Item>
                Байгууллагын гэрчилгээний хуулбар
              </Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.company_certificate[0]
                    .physical_path || ""
                )}
              </Descriptions.Item>

              <Descriptions.Item>
                Цаашид үйл ажиллагаа сайжруулах чиглэсэн төлөвлөгөө
              </Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.further_improvement_plan[0]
                    .physical_path || ""
                )}
              </Descriptions.Item>

              <Descriptions.Item>
                Нийгмийн хамгааллын хяналтын улсын байцаагчийн дүгнэлт
              </Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.conclusion_of_security[0]
                    .physical_path || ""
                )}
              </Descriptions.Item>
            </Descriptions>
          </Card>

          <Card className="mt-5">
            <span className="text-[20px] font-semibold">Тайлан</span>

            <Descriptions bordered column={2} size="small">
              <Descriptions.Item>
                Асрамжийн газарт мөрдөгдөж буй стандартын шаардлагын
                хэрэгжилтийн тайлан
              </Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.standardized_report[0]
                    .physical_path || ""
                )}
              </Descriptions.Item>

              <Descriptions.Item>
                Санхүүгийн баталгаажсан тайлан
              </Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.financial_statement[0]
                    .physical_path || ""
                )}
              </Descriptions.Item>

              <Descriptions.Item>
                Магадлан итгэмжлэл хүчинтэй хугацааны үйл ажиллагааны тайлан
              </Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.activity_report[0].physical_path ||
                    ""
                )}
              </Descriptions.Item>

              <Descriptions.Item>Жилийн эцсийн тайлан</Descriptions.Item>
              <Descriptions.Item>
                {getLink(
                  accreditationData?.data?.year_end_report[0].physical_path ||
                    ""
                )}
              </Descriptions.Item>
            </Descriptions>
          </Card>
        </>
      )}
    </div>
  );
};

export default AccreditationView;
