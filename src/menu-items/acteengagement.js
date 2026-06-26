// assets
import { FilePdfOutlined, MessageOutlined } from "@ant-design/icons";

// icons
const icons = {
  FilePdfOutlined,
  MessageOutlined,
};

// ==============================|| MENU ITEMS - UTILITIES ||============================== //

const ActeEngagement = {
  id: "Others",
  title: "Others",
  type: "group",
  children: [
    {
      id: "Communication",
      title: "Communication",
      type: "item",
      url: "/communication",
      icon: icons.MessageOutlined,
    },
    {
      id: "Account Manager",
      title: "Account Manager",
      type: "item",
      url: "/account_manager",
      icon: icons.FilePdfOutlined,
    },
    {
      id: "Ontime",
      title: "Ontime",
      type: "item",
      url: "/ontime",
      icon: icons.FilePdfOutlined,
    },
  ],
};

export default ActeEngagement;
