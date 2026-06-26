import { Edit } from "@mui/icons-material";
import { Box, Checkbox, Fab, Paper, Typography } from "@mui/material";
import axios from "axios";
import LoadingImage from "Control/Loading";
import _ from "lodash";
import React from "react";
import { useLocation } from "react-router";
import { config, lien_intervention } from "static/Lien";
import Popup from "static/Popup";
import AddQuestion from "./AddQuestion";
import Section from "./Section";
import "./styletableau.css";

function ConfirFormulaire() {
  const location = useLocation();
  const { state } = location;
  const [dataedit, setDataEdit] = React.useState();
  const [openedit, setOpenEdit] = React.useState(false);
  const [load, setLoad] = React.useState(true);
  const [data, setData] = React.useState([]);
  const [open, setOpen] = React.useState(false);
  const [openbranche, setOpenBranche] = React.useState(false);

  const loading = async () => {
    try {
      setLoad(true);
      const response = await axios.get(
        `${lien_intervention}/readFormulaire/${state}/superUser`,
        config,
      );
      if (response.status === 200) {
        setData(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  React.useEffect(() => {
    loading();
  }, []);

  const functionEdit = (d) => {
    setDataEdit(d);
    setOpenEdit(true);
  };

  const returnQuestions = (branche) => _.filter(data, { idBranche: branche });

  return (
    <Box p={2}>
      {data.length > 0 && (
        <div className="table-container">
          <table className="custom-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Question</th>
                <th>Type</th>
                <th>Options</th>
                <th>Required</th>
                <th>Show</th>
                <th>Condition</th>
                <th>Target</th>
                <th>Edit</th>
              </tr>
            </thead>

            <tbody>
              {data[0].intervention.branches.map((branche) => (
                <React.Fragment key={branche._id}>
                  {/* SECTION */}
                  <tr className="section-row">
                    <td colSpan={10}>{branche.title}</td>
                  </tr>

                  {returnQuestions(branche.idBranche).map((question, key) => (
                    <tr key={question._id}>
                      <td>{key + 1}</td>

                      <td>{question.title}</td>

                      <td>
                        <span className="chip">{question.types}</span>
                      </td>
                      <td>
                        {question.items.length > 0 ? (
                          <ol>
                            {question.items.map((x, i) => (
                              <li key={i}>{x}</li>
                            ))}
                          </ol>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td>
                        <Checkbox
                          checked={question.obligatoire ? true : false}
                        />
                      </td>
                      <td>
                        <Checkbox checked={question.show ? true : false} />
                      </td>
                      <td>
                        {question.condition && question.condition.idQuestion ? (
                          <>
                            <div>
                              {
                                data.find(
                                  (x) => x.id === question.condition.idQuestion,
                                )?.title
                              }
                            </div>
                            <span className="chip">
                              {question.condition.value}
                            </span>
                          </>
                        ) : (
                          "-"
                        )}
                      </td>

                      <td>
                        {question.concernant.length > 0 ? (
                          <ol>
                            {question.concernant.map((x, i) => (
                              <li key={i}>{x.title}</li>
                            ))}
                          </ol>
                        ) : (
                          "-"
                        )}
                      </td>
                      <td>
                        <Fab
                          onClick={() => functionEdit(question)}
                          size="small"
                          color="primary"
                        >
                          <Edit fontSize="small" />
                        </Fab>
                      </td>
                    </tr>
                  ))}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {load ? (
        <LoadingImage />
      ) : (
        <>
          <Paper
            sx={{
              p: 2,
              mb: 2,
              borderRadius: 3,
              textAlign: "center",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              // "&:hover": { backgroundColor: "#f5f5f5" },
            }}
          >
            <Box>
              <Typography variant="h6" fontWeight="bold">
                {data.length > 0 ? data[0].intervention.title : "Formulaire"}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                {data.length === 0
                  ? "Aucune question"
                  : `${data.length} question(s)`}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", gap: "20px" }}>
              <Typography
                onClick={() => setOpenBranche(true)}
                color="primary"
                fontWeight="bold"
                sx={{ cursor: "pointer" }}
              >
                + Add a section
              </Typography>
              <Typography
                onClick={() => setOpen(true)}
                color="primary"
                fontWeight="bold"
                sx={{ cursor: "pointer" }}
              >
                + Add a question
              </Typography>
            </Box>
          </Paper>
        </>
      )}
      {/* POPUPS */}
      <Popup open={open} setOpen={setOpen} title="Add a question">
        <AddQuestion data={data} setData={setData} id={state} />
      </Popup>
      <Popup open={openedit} setOpen={setOpenEdit} title="Edit question">
        <AddQuestion
          dataedit={dataedit}
          data={data}
          setData={setData}
          id={state}
        />
      </Popup>

      <Popup
        open={openbranche}
        setOpen={setOpenBranche}
        title="Ajouter une section"
      >
        <Section id={state} loading={loading} />
      </Popup>
    </Box>
  );
}

export default ConfirFormulaire;
