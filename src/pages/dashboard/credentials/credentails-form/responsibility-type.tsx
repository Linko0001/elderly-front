import { ProFormInstance } from "@ant-design/pro-form";
import { Button, Card } from "antd";
import { SectionField, UploadDraggerButton } from "components/index";
import React from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

const ResponsibilityType = ({
  formRef,
  setCurrent,
}: {
  formRef: React.MutableRefObject<ProFormInstance | undefined>;
  setCurrent: Function;
}) => {
  return (
    <Card title={"Хариуцлагын хэлбэр"} className="bg-[#F5F8F8]">
      <SectionField
        label="Асрамжийн газарт мөрдөгдөж буй стандартын шаардлагын хэрэгжилтийн дэлгэрэнгүй тайлан"
        children={
          <UploadDraggerButton name={"standardized_report"} required={false} />
        }
      />
      <SectionField
        label="Санхүүгийн баталгаажсан тайлан"
        children={
          <UploadDraggerButton name={"financial_statement"} required={false} />
        }
      />
      <SectionField
        label="Магадлан итгэмжлэл хүчинтэй хугацааны үйл ажиллагааны тайлан"
        children={
          <UploadDraggerButton name={"activity_report"} required={false} />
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
          Хадгалах
          <FaArrowRight />
        </Button>
      </div>
    </Card>
  );
};

export default ResponsibilityType;
