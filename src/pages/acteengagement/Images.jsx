import { Grid, Typography } from "@mui/material";
import { Image, Space } from "antd";
import { lien_image } from "static/Lien";

function EngagementDetails({ engagement }) {
  return (
    <Grid container spacing={2}>
      <Grid item lg={4} xs={12}>
        <Typography variant="subtitle2" fontWeight="600" mb={1}>
          Photo de l&apos;acte d&apos;engagement
        </Typography>
        <Space size={12} style={{ padding: "10px" }}>
          <Image
            src={`${lien_image}/${engagement.acte_engagement}`}
            placeholder={
              <Image
                preview={false}
                src={`${lien_image}/${engagement.acte_engagement}`}
                width={200}
              />
            }
          />
        </Space>
      </Grid>

      <Grid item lg={4} xs={12}>
        <Typography variant="subtitle2" fontWeight="600" mb={1}>
          Acte signé (client + staff + manager)
        </Typography>
        <Space size={12} style={{ padding: "10px" }}>
          <Image
            src={`${lien_image}/${engagement.acte_engagement_client}`}
            placeholder={
              <Image
                preview={false}
                src={`${lien_image}/${engagement.acte_engagement_client}`}
                width={200}
              />
            }
          />
        </Space>
      </Grid>

      <Grid item lg={4} xs={12}>
        <Typography variant="subtitle2" fontWeight="600" mb={1}>
          Capture de la géolocalisation
        </Typography>
        <Space size={12} style={{ padding: "10px" }}>
          <Image
            src={`${lien_image}/${engagement.googlemap}`}
            placeholder={
              <Image
                preview={false}
                src={`${lien_image}/${engagement.googlemap}`}
                width={200}
              />
            }
          />
        </Space>
      </Grid>
    </Grid>
  );
}
export default EngagementDetails;
