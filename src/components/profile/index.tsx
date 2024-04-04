import { UserOutlined } from "@ant-design/icons";
import { Avatar, Flex } from "antd";
import { CreatedEmployee } from "service/care-information/types";
import file from "service/file";
import { firstLastNames } from "utils/index";

type Props = {
  user?: CreatedEmployee;
};

export const Profile = ({ user }: Props) => {
  return (
    <Flex align="center" gap={10}>
      <Avatar
        style={{ backgroundColor: "#87d068" }}
        src={file.fileToUrl(user?.profile.physical_path || "")}
        size={"small"}
      />
      <Flex vertical className="text-xs">
        <span>
          {firstLastNames(user?.last_name, user?.first_name) || "Нэр"}
        </span>
        <span>{user?.position}</span>
      </Flex>
    </Flex>
  );
};
