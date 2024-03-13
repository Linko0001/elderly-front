import { ArrowLeftOutlined, ArrowRightOutlined, DatabaseFilled, RightCircleFilled } from "@ant-design/icons";
import ProForm, { ProFormInstance } from "@ant-design/pro-form";
import { useRequest } from "ahooks";
import { Button, Card, Col, Row, Spin, Typography, UploadFile, message, notification } from "antd";
import { UploadButton } from "components/index";
import { AccreditationStatus } from "config";
import dayjs from "dayjs";
import React, { useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import accreditation from "service/accreditation";
import file from "service/file";
import { AntdFile } from "types";
import { AccreditationStatusTag } from "utils/utils_func";

const waitTime = (time: number = 100) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(true);
    }, time);
  });
};

const AccreditationUpdate: React.FC<any> = () => {
  const formRef = useRef<
    ProFormInstance<{
      letter_of_request: any
      resumes_of_employees: any
      company_profile: any
      company_certificate: any
      further_improvement_plan: any
      conclusion_of_security: any
      standardized_report: any
      financial_statement: any
      activity_report: any
      year_end_report: any
    }>
  >();

  const uploadMulti = useRequest(file.uploads, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const accreditationData = useRequest(accreditation.get, {
    manual: true,
    onError: (err) =>
      notification.error({
        message: err.message,
      }),
  });

  const { id } = useParams();
  useEffect(() => {
    if (id) {
      accreditationData.run(parseInt(id))
    }
  }, [id]);
  console.log(accreditationData)

  return (
    <div>
      {accreditationData.loading ? <Spin /> :
        <>
          <Card>
            <div className="flex justify-between">
              <div className="flex gap-5 items-center">
                <Link to="/dashboard/credentials">
                  <Button className="font-semibold" icon={<ArrowLeftOutlined rev="" />} type="default">Буцах</Button>
                </Link>
                <span className="font-base text-black font-semibold">{accreditationData?.data?.year} он</span>
              </div>
              <div>
                Хадгалсан: <span className="font-base text-black font-semibold"> {dayjs(accreditationData?.data?.updated_at).format("YYYY-MM-DD")}</span>
                {accreditationData.data?.status === AccreditationStatus.Temprary ? <Button className="ml-4" icon={<ArrowRightOutlined rev="" />} type="primary">Хүсэлт илгээх</Button> : null}
              </div>
            </div>
          </Card>

          <ProForm<{
            letter_of_request: any
            resumes_of_employees: any
            company_profile: any
            company_certificate: any
            further_improvement_plan: any
            conclusion_of_security: any
            standardized_report: any
            financial_statement: any
            activity_report: any
            year_end_report: any
          }>
            onFinish={async (values) => {
              console.log(values);

              if (values.letter_of_request && values.letter_of_request?.length > 0) {
                values.letter_of_request = await uploadMulti
                  .runAsync({
                    names: values.letter_of_request?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.letter_of_request,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.resumes_of_employees && values.resumes_of_employees?.length > 0) {
                values.resumes_of_employees = await uploadMulti
                  .runAsync({
                    names: values.resumes_of_employees?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.resumes_of_employees,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.company_profile && values.company_profile?.length > 0) {
                values.company_profile = await uploadMulti
                  .runAsync({
                    names: values.company_profile?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.company_profile,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.company_certificate && values.company_certificate?.length > 0) {
                values.company_certificate = await uploadMulti
                  .runAsync({
                    names: values.company_certificate?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.company_certificate,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.further_improvement_plan && values.further_improvement_plan?.length > 0) {
                values.further_improvement_plan = await uploadMulti
                  .runAsync({
                    names: values.further_improvement_plan?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.further_improvement_plan,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.conclusion_of_security && values.conclusion_of_security?.length > 0) {
                values.conclusion_of_security = await uploadMulti
                  .runAsync({
                    names: values.conclusion_of_security?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.conclusion_of_security,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.standardized_report && values.standardized_report?.length > 0) {
                values.standardized_report = await uploadMulti
                  .runAsync({
                    names: values.standardized_report?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.standardized_report,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.financial_statement && values.financial_statement?.length > 0) {
                values.financial_statement = await uploadMulti
                  .runAsync({
                    names: values.financial_statement?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.financial_statement,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.activity_report && values.activity_report?.length > 0) {
                values.activity_report = await uploadMulti
                  .runAsync({
                    names: values.activity_report?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.activity_report,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }
              if (values.year_end_report && values.year_end_report?.length > 0) {
                values.year_end_report = await uploadMulti
                  .runAsync({
                    names: values.year_end_report?.map(
                      (el: UploadFile) => el?.name
                    ),
                    files: values.year_end_report,
                  })
                  .then((el: any) => el.map((el: any) => el.id));
              }

              console.log(values)
              message.success('提交成功');
              // create.run(values)
            }}
            loading={accreditationData.loading}
            formRef={formRef}
            params={{ id: '100' }}
            formKey="base-form-use-demo"
            initialValues={{
              company_certificate: accreditationData.data?.company_certificate.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              company_profile: accreditationData.data?.company_profile.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              conclusion_of_security: accreditationData.data?.conclusion_of_security.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              financial_statement: accreditationData.data?.financial_statement.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              further_improvement_plan: accreditationData.data?.further_improvement_plan.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              letter_of_request: accreditationData.data?.letter_of_request.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              resumes_of_employees: accreditationData.data?.resumes_of_employees.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              standardized_report: accreditationData.data?.standardized_report.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              year_end_report: accreditationData.data?.year_end_report.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
              activity_report: accreditationData.data?.activity_report.reduce<AntdFile[]>((acc, record) => {
                acc.push({
                  uid: record.file_name,
                  name: record.file_name,
                  fileName: record.file_name,
                  status: "done",
                  url: `${import.meta.env.VITE_FILE_GET_URL}${record.physical_path}`,
                  response: "done",
                  size: record.file_size
                })
                return acc
              }, []),
            }}
            title="Магадлан итгэмжлэх хүсэлтийн маягт"
            autoFocusFirstInput
            submitter={{
              render: ({ submit }) => {
                return (
                  <div className="mt-5 float-right	">
                    <div className="flex items-center gap-1" >
                      <Button
                        size="large"
                        type="primary"
                        onClick={() => formRef.current?.submit()}
                      >
                        Түр хадгалах
                      </Button>
                    </div>
                  </div >
                );
              },
            }}
          >
            <Card className="mt-5">
              <span className="text-[20px] font-semibold">Магадлан итгэмжлэх хүсэлтийн маягт</span>

              <Row gutter={10} className="mt-5">
                <Col span={12}>
                  <UploadButton
                    required
                    name={"letter_of_request"}
                    label="Магадлан итгэмжлэлд орохыг хүссэн албан бичиг"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />
                </Col>
                <Col span={12}>
                  <UploadButton
                    required
                    name={"resumes_of_employees"}
                    label="Ажилтан, албан хаагчдын дэлгэрэнгүй анкет"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />

                </Col>
                <Col span={12}>
                  <UploadButton
                    required
                    name={"company_profile"}
                    label="Байгууллагын танилцуулга"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />
                </Col>
                <Col span={12}>
                  <UploadButton
                    required
                    name={"company_certificate"}
                    label="Байгууллагын гэрчилгээний хуулбар"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />
                </Col>

                <Col span={12}>
                  <UploadButton
                    required
                    name={"further_improvement_plan"}
                    label="Цаашид үйл ажиллагаа сайжруулах чиглэсэн төлөвлөгөө"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />
                </Col>
                <Col span={12}>
                  <UploadButton
                    required
                    name={"conclusion_of_security"}
                    label="Нийгмийн хамгааллын хяналтын улсын байцаагчийн дүгнэлт"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />
                </Col>
              </Row>
            </Card>

            <Card className="mt-5">
              <span className="text-[20px] font-semibold">Тайлан</span>

              <Row gutter={10} className="mt-5">
                <Col span={12}>
                  <UploadButton
                    required
                    name={"standardized_report"}
                    label="Асрамжийн газарт мөрдөгдөж буй стандартын шаардлагын хэрэгжилтийн тайлан"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />
                </Col>
                <Col span={12}>
                  <UploadButton
                    required
                    name={"financial_statement"}
                    label="Санхүүгийн баталгаажсан тайлан"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />

                </Col>
                <Col span={12}>
                  <UploadButton
                    required
                    name={"activity_report"}
                    label="Магадлан итгэмжлэл хүчинтэй хугацааны үйл ажиллагааны тайлан"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />
                </Col>

                <Col span={12}>
                  <UploadButton
                    required
                    name={"year_end_report"}
                    label="Жилийн эцсийн тайлан"
                    extra="PNG, JPG, PDF (хэмжээ: 800x400px)"
                  />
                </Col>
              </Row>
            </Card>
          </ProForm >
        </>}
    </div >

  );
};

export default AccreditationUpdate;
