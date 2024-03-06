import { ProFormInstance } from "@ant-design/pro-form";
import { Button, Card } from "antd";
import {
  SectionField,
  UploadButton,
  UploadDraggerButton,
} from "components/index";
import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const RequestForm = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  return (
    <Card
      title={"Магадлан итгэмжлэх хүсэлтийн маягт"}
      className="bg-[#F5F8F8] w-[100%]"
    >
      <SectionField
        label="Магадлан итгэмжлэлд орохыг хүссэн албан бичиг"
        children={
          <UploadDraggerButton name={"letter_of_request"} required={false} />
        }
      />
      <SectionField
        label="Ажилтан, албан хаагчдын дэлгэрэнгүй анкет"
        children={
          <UploadDraggerButton name={"resumes_of_employees"} required={false} />
        }
      />
      <SectionField
        label="Байгууллагын танилцуулга"
        children={
          <UploadDraggerButton name={"company_profile"} required={false} />
        }
      />
      <SectionField
        label="Байгууллагын гэрчилгээний хуулбар"
        children={
          <UploadDraggerButton name={"company_certificate"} required={false} />
        }
      />
      <SectionField
        label="Цаашид үйл ажиллагаа сайжруулах чиглэсэн төлөвлөгөө"
        children={
          <UploadDraggerButton
            name={"further_improvement_plan"}
            required={false}
          />
        }
      />
      <SectionField
        label="Нийгмийн хамгааллын хяналтын улсын байцаагчийн дүгнэлт"
        children={
          <UploadDraggerButton
            name={"conclusion_of_security"}
            required={false}
          />
        }
      />
      <div className="flex gap-2 justify-end">
        <Button
          type="default"
          onClick={() => setCurrent(0)}
          className="flex justify-center items-center gap-2"
        >
          <FaArrowLeft />
          Буцах
        </Button>
        <Button
          type="primary"
          onClick={() => formRef.current?.submit()}
          className="flex justify-center items-center gap-2"
        >
          Үргэжлүүлэх
          <FaArrowRight />
        </Button>
      </div>
    </Card>
  );
};

export default RequestForm;
