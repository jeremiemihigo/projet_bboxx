// assets
import {
  BarChartOutlined,
  BgColorsOutlined,
  CheckOutlined,
  ContactsOutlined,
  FileOutlined,
  FontSizeOutlined,
  RollbackOutlined,
} from '@ant-design/icons';

// icons
const icons = {
  FontSizeOutlined,
  BgColorsOutlined,
  FileOutlined,
  RollbackOutlined,
  BarChartOutlined,
  CheckOutlined,
  ContactsOutlined,
};

// ==============================|| MENU ITEMS - UTILITIES ||============================== //

const utilities = {
  id: 'utilities',
  title: 'Household visit',
  type: 'group',
  children: [
    {
      id: 'Request',
      title: 'Request',
      type: 'item',
      url: '/demandes',
      badge: 'demande',
      icon: icons.FontSizeOutlined,
    },
    {
      id: 'Customer details',
      title: 'Customer details',
      type: 'item',
      url: '/reponses',
      icon: icons.BgColorsOutlined,
    },
    {
      id: 'Statistics (vm)',
      title: 'Statistics (vm)',
      type: 'item',
      url: '/statistiques',
      icon: icons.BarChartOutlined,
    },
    {
      id: 'Approbation',
      title: 'Approbation',
      type: 'item',
      url: '/approbation',
      badge: 'appro',
      icon: icons.CheckOutlined,
    },
    {
      id: 'SAT confirmation',
      title: 'SAT confirmation',
      type: 'item',
      url: '/changement_adresse',
      icon: icons.ContactsOutlined,
      badge: 'confirmation_sat',
    },
    {
      id: 'Report',
      title: 'Report',
      type: 'item',
      url: '/rapport',
      icon: icons.FileOutlined,
    },
  ],
};

export default utilities;
