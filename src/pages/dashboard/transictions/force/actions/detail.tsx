import { IModalForm } from "components/modal";
import { TransictiontypeList } from "service/transictions/types";
import { ActionComponentProps } from "types";

export const DetailService = ({
  onCancel,
  detail,
  open,
}: ActionComponentProps<TransictiontypeList>) => {
  return (
    <IModalForm
      title="Асруулагчийн дэлгэрэнгүй мэдээлэл"
      submitter={false}
      open={open}
      modalProps={{ onCancel }}
    >
      <div> ym</div>
    </IModalForm>
  );
};
