import { Paper } from "@mui/material";
import axios from "axios";
import moment from "moment";
import React from "react";
import { account_manager, config } from "static/Lien";
import Popup from "static/Popup";
import Images from "./Images";

const tableStyles = {
  width: "100%",
  borderCollapse: "collapse",
  marginTop: "20px",
  fontSize: "14px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
};

const thStyles = {
  backgroundColor: "#f5f5f5",
  padding: "12px 8px",
  textAlign: "center",
  border: "1px solid #ddd",
  fontWeight: "bold",
  fontSize: "13px",
};

const tdStyles = {
  padding: "10px 8px",
  border: "1px solid #ddd",
  textAlign: "center",
  verticalAlign: "middle",
};

const tableContainerStyles = {
  overflowX: "auto",
};

function ActeEngagement() {
  const [data, setData] = React.useState([]);
  const [loading, setLoading] = React.useState(false);
  const searchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${account_manager}/readActeEngagement`,
        config
      );
      if (response.status === 200) {
        setData(response.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      await searchData();
    };
    initialize();
  }, []);

  const [engagement, setEngagement] = React.useState();
  const [open, setOpen] = React.useState(false);
  const functionopen = (index) => {
    setEngagement(index);
    setOpen(true);
  };

  return (
    <>
      <Paper sx={{ padding: "20px" }} elevation={3}>
        <div style={tableContainerStyles}>
          <table style={tableStyles}>
            <thead>
              <tr>
                <th style={thStyles} rowSpan={2}>
                  Customer ID
                </th>
                <th style={thStyles} rowSpan={2}>
                  Customer Name
                </th>
                <th style={thStyles} rowSpan={2}>
                  Shop
                </th>
                <th style={thStyles} rowSpan={2}>
                  Status
                </th>
                <th style={thStyles} rowSpan={2}>
                  Tot Amount
                </th>
                <th
                  style={{ ...thStyles, backgroundColor: "#e3f2fd" }}
                  colSpan={2}
                >
                  First Engagement
                </th>
                <th
                  style={{ ...thStyles, backgroundColor: "#f3e5f5" }}
                  colSpan={2}
                >
                  Second Engagement
                </th>
                <th
                  style={{ ...thStyles, backgroundColor: "#e8f5e8" }}
                  colSpan={2}
                >
                  Third Engagement
                </th>
                <th style={thStyles} rowSpan={2}>
                  Agent
                </th>
                <th style={thStyles} rowSpan={2}>
                  Saved Date
                </th>
                <th style={thStyles} rowSpan={2}>
                  Checked by
                </th>
              </tr>
              <tr>
                <th style={{ ...thStyles, backgroundColor: "#e3f2fd" }}>
                  Amount
                </th>
                <th style={{ ...thStyles, backgroundColor: "#e3f2fd" }}>
                  Date
                </th>
                <th style={{ ...thStyles, backgroundColor: "#f3e5f5" }}>
                  Amount
                </th>
                <th style={{ ...thStyles, backgroundColor: "#f3e5f5" }}>
                  Date
                </th>
                <th style={{ ...thStyles, backgroundColor: "#e8f5e8" }}>
                  Amount
                </th>
                <th style={{ ...thStyles, backgroundColor: "#e8f5e8" }}>
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr
                  key={item.id}
                  onClick={() => functionopen(item)}
                  style={{
                    backgroundColor: index % 2 === 0 ? "#fafafa" : "white",
                    cursor: "pointer",
                  }}
                >
                  <td style={tdStyles}>{item.customer_id}</td>
                  <td
                    style={{
                      ...tdStyles,
                      textAlign: "left",
                      fontWeight: "500",
                    }}
                  >
                    {item.customer_name}
                  </td>
                  <td style={tdStyles}>{item.shop}</td>
                  <td
                    style={{
                      ...tdStyles,
                      backgroundColor:
                        item.statut === "Actif" ? "#e8f5e8" : "#ffebee",
                      fontWeight: "500",
                    }}
                  >
                    {item.statut}
                  </td>
                  <td style={tdStyles}>
                    {item.montant ? `$${item.montant}` : "-"}
                  </td>
                  <td
                    style={{
                      ...tdStyles,
                      backgroundColor: "#f8fbff",
                      fontWeight: "500",
                    }}
                  >
                    {item.premier_engagement.montant
                      ? `$${item.premier_engagement.montant}`
                      : "-"}
                  </td>
                  <td style={{ ...tdStyles, backgroundColor: "#f8fbff" }}>
                    {item.premier_engagement.date > 0
                      ? moment(item.premier_engagement.date).format(
                          "DD/MM/YYYY"
                        )
                      : "-"}
                  </td>
                  <td
                    style={{
                      ...tdStyles,
                      backgroundColor: "#faf8ff",
                      fontWeight: "500",
                    }}
                  >
                    {item.deuxieme_engagement.montant
                      ? `$${item.deuxieme_engagement.montant}`
                      : "-"}
                  </td>
                  <td style={{ ...tdStyles, backgroundColor: "#faf8ff" }}>
                    {item.deuxieme_engagement.date > 0
                      ? moment(item.deuxieme_engagement.date).format(
                          "DD/MM/YYYY"
                        )
                      : "-"}
                  </td>
                  <td
                    style={{
                      ...tdStyles,
                      backgroundColor: "#f8fff8",
                      fontWeight: "500",
                    }}
                  >
                    {item.troisieme_engagement.montant
                      ? `$${item.troisieme_engagement.montant}`
                      : "-"}
                  </td>
                  <td style={{ ...tdStyles, backgroundColor: "#f8fff8" }}>
                    {item.troisieme_engagement.date > 0
                      ? moment(item.troisieme_engagement.date).format(
                          "DD/MM/YYYY"
                        )
                      : "-"}
                  </td>
                  <td style={tdStyles}>{item.agent}</td>

                  <td style={tdStyles}>
                    {item.dateSave
                      ? moment(item.dateSave).format("DD/MM/YYYY HH:mm")
                      : "-"}
                  </td>
                  <td style={{ ...tdStyles, textAlign: "left" }}>
                    {item.savedBy}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {loading && (
          <div
            style={{
              textAlign: "center",
              marginTop: "20px",
              padding: "20px",
              backgroundColor: "#f5f5f5",
              borderRadius: "8px",
            }}
          >
            <p style={{ margin: 0, fontSize: "16px", color: "#666" }}>
              Chargement des données...
            </p>
          </div>
        )}

        {!loading && data.length === 0 && (
          <div
            style={{
              textAlign: "center",
              marginTop: "20px",
              padding: "40px",
              backgroundColor: "#f9f9f9",
              borderRadius: "8px",
            }}
          >
            <p style={{ margin: 0, fontSize: "16px", color: "#666" }}>
              Aucune donnée disponible
            </p>
          </div>
        )}
      </Paper>
      {engagement && (
        <Popup open={open} setOpen={setOpen} title="">
          <Images engagement={engagement} />
        </Popup>
      )}
    </>
  );
}

export default ActeEngagement;
