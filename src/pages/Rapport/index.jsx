import {
  ContactsOutlined,
  HomeOutlined,
  IssuesCloseOutlined,
  MoneyCollectOutlined,
  ToolOutlined,
} from "@ant-design/icons";
import { SupportAgent } from "@mui/icons-material";
import { Grid, Paper } from "@mui/material";
import { useNavigate } from "react-router-dom";
import "./style.css";

function Index() {
  const navigation = useNavigate();

  const clic = (link) => {
    navigation(link);
  };

  const liste = [
    {
      id: 1,
      title: "Household visit",
      icon: <HomeOutlined />,
      link: "r_visit",
    },
    {
      id: 2,
      title: "Technical issue",
      icon: <IssuesCloseOutlined />,
      link: "r_technical",
    },
    {
      id: 3,
      title: "All contacts of the customer",
      icon: <ContactsOutlined />,
      link: "r_callclient",
    },
    {
      id: 4,
      title: "Customer to call back",
      icon: <SupportAgent />,
      link: "r_callback",
    },
    {
      id: 5,
      title: "Information",
      icon: <SupportAgent />,
      link: "r_renseignement",
    },
    {
      id: 6,
      title: "Portofolio",
      icon: <MoneyCollectOutlined />,
      link: "r_portofolio",
    },
    {
      id: 7,
      title: "Intervention",
      icon: <ToolOutlined />,
      link: "report_intervention",
    },
  ];
  return (
    <Grid container>
      {liste.map((index) => {
        return (
          <Grid key={index.id} item lg={3} xs={12} sm={6} md={4}>
            <Paper
              onClick={() => clic(`/${index.link}`)}
              className="elementPaper"
              sx={{
                height: "5rem",
                margin: "5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div className="element">
                {index.icon}
                <p>{index.title}</p>
              </div>
            </Paper>
          </Grid>
        );
      })}
    </Grid>
  );
}

export default Index;
