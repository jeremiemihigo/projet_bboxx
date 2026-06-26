import { AttachFile, People, Send } from "@mui/icons-material";
import {
  Autocomplete,
  Button,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import axios from "axios";
import { useContext, useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useNavigate } from "react-router";
import { communication, config, configfile } from "static/Lien";
import { CreateContexteCommunication } from "./context";
import ReturnIcon from "./returnIcon";
import "./style.css";

function getFileName(file) {
  if (file && typeof file.name === "string") {
    return file.name;
  }
  if (file && typeof file.originalname === "string") {
    return file.originalname;
  }
  if (file && typeof file.filename === "string") {
    return file.filename;
  }
  if (file && typeof file.preview === "string") {
    try {
      const url = new URL(file.preview);
      return decodeURIComponent(url.pathname.split("/").pop());
    } catch {
      /* ignore parse errors */
    }
  }
  // Fallback inconnu
  return "fichier";
}

const modules = {
  toolbar: [
    [{ header: [1, 2, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ color: [] }, { background: [] }],
    [{ align: [] }],
    [{ list: "ordered" }, { list: "bullet" }],
    ["clean"],
  ],
};

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "color",
  "background",
  "align",
  "list",
  "bullet",
];

const label = [
  { title: "Techniciens", value: "tech" },
  { title: "Agent", value: "agent" },
  { title: "Stagiaire", value: "stagiaire" },
  { title: "AR", value: "AR" },
  { title: "Account_Manager", value: "Account_Manager" },
];

export default function MailEditor() {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const [attachments, setAttachments] = useState([]);
  const [concerne, setConcerne] = useState([]);
  const [object, setObject] = useState("");
  const { package_message, setPackageMessage } = useContext(
    CreateContexteCommunication,
  );
  const [to, setTo] = useState([]);
  const [load, setLoad] = useState(true);

  const loadingposterole = async () => {
    try {
      const response = await axios.get(
        `${communication}/readRoleAndPoste`,
        config,
      );
      if (response.status === 200) {
        setTo([...to, ...response.data]);
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    const initialize = async () => {
      await loadingposterole();
      setLoad(false);
    };
    initialize();
  }, []);

  const onDrop = (acceptedFiles) => {
    const files = acceptedFiles.map((file) =>
      Object.assign(file, {
        preview: file.type.startsWith("image/")
          ? URL.createObjectURL(file)
          : null,
      }),
    );
    setAttachments((prev) => [...prev, ...files]);
  };

  const { getRootProps, getInputProps, open } = useDropzone({
    accept: {
      "image/*": [],
      "application/pdf": [],
      "application/msword": [],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
        [],
      "application/vnd.ms-excel": [],
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": [],
    },
    onDrop,
    noClick: true, // on gère nous-même le bouton "Joindre un fichier"
  });

  const sendData = async (event) => {
    event.preventDefault();
    try {
      const to = concerne.length > 0 && concerne.map((x) => x.value);

      // Pour envoyer plusieurs fichiers avec FormData, il faut les ajouter un par un avec le même champ (ici "files")
      const formData = new FormData();
      formData.append("object", object);
      formData.append("to", to);
      formData.append("content", message);
      attachments.forEach((file) => {
        formData.append("files", file);
      });
      const response = await axios.post(
        `${communication}/communication_message`,
        formData,
        configfile,
      );
      if (response.status === 200) {
        setPackageMessage([response.data, ...package_message]);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div
      {...getRootProps()}
      style={{
        margin: "auto",
        background: "white",
        padding: "0px 10px 20px 10px",
      }}
    >
      <div style={{ marginBottom: "10px" }}>
        <input {...getInputProps()} />
        <Tooltip title="Attach file">
          <Button onClick={open} variant="contained" color="primary">
            <AttachFile fontSize="small" />
          </Button>
        </Tooltip>
        <Tooltip title="Group">
          <Button
            onClick={() => navigate("/communication_group")}
            variant="contained"
            sx={{ marginLeft: "10px" }}
            color="primary"
          >
            <People fontSize="small" />
          </Button>
        </Tooltip>
        <Tooltip title="Send message">
          <Button
            onClick={(event) => {
              sendData(event);
            }}
            variant="contained"
            sx={{ marginLeft: "10px" }}
            color="primary"
          >
            <Send fontSize="small" />
          </Button>
        </Tooltip>
      </div>
      {attachments.length > 0 && (
        <div style={{ margin: "10px 0px" }}>
          <h4>Pièces jointes :</h4>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 15 }}>
            {attachments.map((file, i) => {
              return (
                <div
                  key={i}
                  style={{
                    width: 150,
                    border: "1px solid #ddd",
                    borderRadius: 8,
                    padding: 10,
                    textAlign: "center",
                    background: "white",
                    display: "flex",
                    justifyContent: "flex-end",
                    flexDirection: "column",
                  }}
                >
                  <div>
                    {file.preview ? (
                      <img
                        src={file.preview}
                        alt=""
                        style={{
                          width: "100%",
                          height: 80,
                          objectFit: "cover",
                          borderRadius: 4,
                        }}
                      />
                    ) : (
                      <div className="iconoutlook">
                        <ReturnIcon originalname={getFileName(file)} />
                      </div>
                    )}
                    <p
                      style={{
                        fontSize: 12,
                        marginTop: 5,
                        wordWrap: "break-word",
                      }}
                    >
                      {file.name}
                    </p>
                  </div>
                  <Typography
                    onClick={() => {
                      setAttachments(attachments.splice(i, 1));
                    }}
                    component="p"
                    sx={{ cursor: "pointer" }}
                  >
                    Delete
                  </Typography>
                </div>
              );
            })}
          </div>
        </div>
      )}
      {!load && (
        <>
          <div>
            <Autocomplete
              multiple
              value={concerne}
              id="tags-outlined"
              onChange={(event, newValue) => {
                if (typeof newValue === "string") {
                  setConcerne({
                    title: newValue,
                  });
                } else if (newValue && newValue.inputValue) {
                  // Create a new value from the user input
                  setConcerne({
                    title: newValue.inputValue,
                  });
                } else {
                  setConcerne(newValue);
                }
              }}
              options={[...label, ...to]}
              getOptionLabel={(option) => option.title}
              renderOption={(props, option) => (
                <li key={option.value} {...props}>
                  {option.title}
                </li>
              )}
              filterSelectedOptions
              renderInput={(params) => (
                <TextField {...params} label="To" placeholder="Select one" />
              )}
            />
          </div>
          <div style={{ margin: "10px 0px" }}>
            <TextField
              fullWidth
              value={object}
              label="Add a subject"
              onChange={(event) => setObject(event.target.value)}
            />
          </div>
          <div>
            <ReactQuill
              theme="snow"
              value={message}
              onChange={setMessage}
              modules={modules}
              formats={formats}
              style={{ height: 250, marginBottom: 30 }}
            />
          </div>
        </>
      )}

      {/* Bouton envoyer */}
    </div>
  );
}
