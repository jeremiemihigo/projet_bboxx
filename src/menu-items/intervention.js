import { SettingFilled, ToolOutlined } from '@ant-design/icons';
const icons = {
  SettingFilled,
  ToolOutlined,
};

const Intervention = {
  id: 'Intervention',
  title: 'Intervention',
  type: 'group',
  children: [
    {
      id: 'Intervention',
      title: 'Intervention',
      type: 'item',
      url: 'soumissions_intervention',
      badge: 'action_intervention',
      icon: icons.ToolOutlined,
    },
  ],
};

export default Intervention;
