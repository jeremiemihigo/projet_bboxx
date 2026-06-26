import { closestCenter, DndContext } from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  useSortable,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import {
  Checkbox,
  CircularProgress,
  FormControlLabel,
  FormGroup,
  Paper,
  Typography,
} from "@mui/material";
import { message } from "antd";
import axios from "axios";
import SimpleBackdrop from "Control/Backdrop";
import LoadingImage from "Control/Loading";
import React from "react";
import { useLocation } from "react-router";
import { config, lien_intervention } from "static/Lien";
import "./style.css";

const defaultColumn = [
  "Customer_ID",
  "Customer_name",
  "Shop",
  "Region",
  "Technician",
  "Technician_name",
];

const SortableRow = ({ item, index, data, id, ...others }) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id: item._id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    cursor: "grab",
  };
  return (
    <tr key={index}>
      <td
        {...attributes}
        {...listeners}
        style={{ cursor: "grab", width: "40px" }}
      >
        ☰ {index + 1}
      </td>
      <td ref={setNodeRef} style={style} {...attributes} {...listeners}>
        <Typography>{item.title}</Typography>
        <Typography sx={{ opacity: 0.4, fontWeight: "bolder" }}>
          {
            data.intervention.branches.find(
              (x) => x.idBranche === item.idBranche,
            )?.title
          }
        </Typography>
      </td>
      <td {...others}>
        {id === item.id ? (
          <CircularProgress size={20} />
        ) : (
          <Checkbox checked={item.report} />
        )}
      </td>
    </tr>
  );
};

function ReportConfig() {
  const location = useLocation();
  const { state } = location;

  const [load, setLoad] = React.useState(true);
  const [data, setData] = React.useState();
  const [id, setID] = React.useState("");

  // 🔹 Chargement
  const loadingForm = async () => {
    try {
      const response = await axios.get(
        `${lien_intervention}/readQuestionreport/${state}`,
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
    loadingForm();
  }, []);

  // 🔹 Update checkbox
  const sendData = (id, valeur) => {
    try {
      setID(id);
      axios
        .post(
          `${lien_intervention}/editOneQuestion`,
          {
            id,
            donner: { report: valeur },
          },
          config,
        )
        .then((response) => {
          if (response.status === 200) {
            setData({
              ...data,
              questions: data.questions.map((x) =>
                x.id === response.data.id ? response.data : x,
              ),
            });
            setID("");
          }
        });
    } catch (error) {
      console.log(error);
    }
  };

  // 🔹 Drag end
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (!over) return;

    if (active.id !== over.id) {
      const oldIndex = data.questions.findIndex((q) => q._id === active.id);
      const newIndex = data.questions.findIndex((q) => q._id === over.id);

      const newQuestions = arrayMove(data.questions, oldIndex, newIndex);

      setData({
        ...data,
        questions: newQuestions,
      });
    }
  };
  const [messageApi, contextHolder] = message.useMessage();
  const success = (texte, type) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type: "" + type,
      content: "" + texte,
      duration: 2,
    });
  };
  const [loadIndex, setLoadIndex] = React.useState(false);
  const saveIndexation = async () => {
    try {
      setLoadIndex(true);
      const tables = data.questions.map((index, key) => {
        return {
          indexation: key,
          id: index.id,
        };
      });
      const response = await axios.post(
        `${lien_intervention}/postIndexation`,
        { data: tables },
        config,
      );
      if (response.status === 200) {
        success(response.data, "success");
        setLoadIndex(false);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      {load && <LoadingImage />}
      {contextHolder}
      <SimpleBackdrop open={loadIndex} title="Please wait..." taille="7rem" />
      {data && data.questions.length > 0 && (
        <>
          <Paper sx={{ padding: "20px" }}>
            <Typography sx={{ fontWeight: "bolder" }}>
              {data.intervention.title}
            </Typography>
          </Paper>
          <Paper sx={{ padding: "10px", marginTop: "10px" }}>
            <Typography sx={{ fontWeight: "bolder" }}>
              Default columns
            </Typography>
            <FormGroup
              sx={{ display: "flex", flexDirection: "row", gap: "10px" }}
            >
              {defaultColumn.map((index, key) => {
                return (
                  <FormControlLabel
                    key={key}
                    control={<Checkbox checked={true} />}
                    label={index}
                  />
                );
              })}
            </FormGroup>
          </Paper>

          <div style={{ padding: "10px" }} className="table-container">
            <DndContext
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={data.questions.map((q) => q._id)}
                strategy={verticalListSortingStrategy}
              >
                <table className="custom-table">
                  <thead>
                    <tr>
                      <td>#</td>
                      <td>Question</td>
                      <td>Select</td>
                    </tr>
                  </thead>

                  <tbody>
                    {data.questions.map((item, index) => (
                      <SortableRow
                        key={item._id}
                        item={item}
                        index={index}
                        onClick={() => sendData(item.id, !item.report)}
                        data={data}
                        id={id}
                      />
                    ))}
                  </tbody>
                  <tfoot>
                    <tr>
                      <Typography
                        sx={{ cursor: "pointer" }}
                        component={"td"}
                        color="primary"
                        colSpan={3}
                        onClick={() => saveIndexation()}
                      >
                        Save indexes
                      </Typography>
                    </tr>
                  </tfoot>
                </table>
              </SortableContext>
            </DndContext>
          </div>
        </>
      )}
    </div>
  );
}

export default ReportConfig;
