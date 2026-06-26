import { Edit, Save } from '@mui/icons-material';
import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  FormControlLabel,
  FormGroup,
  TextField,
  Typography,
} from '@mui/material';
import axios from 'axios';
import AutoComplement from 'Control/AutoComplet';
import LoadingImage from 'Control/Loading';
import DirectionSnackbar from 'Control/SnackBar';
import _ from 'lodash';
import React from 'react';
import { config, lien_intervention, lien_settings } from 'static/Lien';
import Selected from 'static/Select';
import * as xlsx from 'xlsx';
import './style.css';

const typesQuestion = ['TEXTE', 'SELECT_ONE', 'SELECT_MANY', 'IMAGE', 'DATE'];
function AddQuestion({ setData, data, id, dataedit }) {
  const [show, setShow] = React.useState(true);
  // const [report, setReport] = React.useState(false);
  const [typeSelect, setType] = React.useState('');
  const [items, setItems] = React.useState([]);
  const [itemchange, setItemsChange] = React.useState('');
  const [brancheSelect, setBrancheSelect] = React.useState('');
  const [interventions, setInterventions] = React.useState([]);
  const [title, setTitle] = React.useState('');
  const [postes, setPostes] = React.useState([]);
  const [concerner, setConcerner] = React.useState([]);
  const [message, setMessage] = React.useState('');
  const [send, setSend] = React.useState(false);
  const [obligatoire, setObligatoire] = React.useState(false);
  //Condition
  const [questionSelect, setQuestionSelect] = React.useState('');
  const [valueCondition, setValueCondition] = React.useState('');

  const [load, setLoad] = React.useState(true);
  const loading = async () => {
    try {
      const response = await axios.get(
        `${lien_intervention}/readIntervention/${id}`,
        config
      );
      const poste = await axios.get(`${lien_settings}/readPoste`, config);
      if (response.status === 200 && poste.status === 200) {
        setInterventions(response.data);
        setPostes(poste.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoad(true);
      await loading();
    };
    initialize();
  }, [id, data]);
  const saveData = async (event) => {
    event.preventDefault();
    try {
      setMessage('');
      setSend(true);
      const donner = {
        idBranche: brancheSelect,
        title,
        types: typeSelect,
        items: _.uniq(items),
        obligatoire,
        code: dataedit ? dataedit.id : false,
        show,
        //report,
        idIntervention: id,
        concerne: concerner.length > 0 ? concerner.map((x) => x.id) : [],
      };
      questionSelect
        ? (donner.condition = {
            idQuestion: questionSelect?.id,
            value: valueCondition,
          })
        : (donner.condition = null);
      const response = await axios.post(
        `${lien_intervention}/addFormulaire`,
        donner,
        config
      );
      if (response.status === 200) {
        if (dataedit) {
          const remplace = data.map((x) =>
            x.id === response.data.id ? response.data : x
          );
          setData(remplace);
        } else {
          setData([...data, response.data]);
        }
        setTitle('');
        setObligatoire(false);
        setType('');
        setItems([]);
        setSend(false);
        setItemsChange('');
        setMessage('Done');
      } else {
        setSend(false);
        setMessage(JSON.stringify(response.data));
      }
    } catch (error) {
      setSend(false);
      setMessage(JSON.stringify(error.message));
    }
  };

  React.useEffect(() => {
    if (dataedit) {
      setConcerner(dataedit.concernant);
      setObligatoire(dataedit.obligatoire);
      setBrancheSelect(dataedit.idBranche);
      setTitle(dataedit.title);
      setType(dataedit.types);
      setItems(dataedit.items);
      setShow(dataedit.show);
      //setReport(dataedit.report);
      if (dataedit.condition) {
        const questioncondition = data.filter(
          (x) => x.id === dataedit.condition.idQuestion
        )[0];
        setQuestionSelect(questioncondition);
        setValueCondition(dataedit.condition.value);
      }
    }
  }, [dataedit]);

  const readUploadFile = (e) => {
    e.preventDefault();
    if (e.target.files) {
      setSend(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        const data = e.target.result;
        const workbook = xlsx.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = xlsx.utils.sheet_to_json(worksheet);
        const datas = json.map((x) => x?.items);
        setItems(datas);
        setSend(false);
      };
      reader.readAsArrayBuffer(e.target.files[0]);
    }
  };
  return (
    <div style={{ minWidth: '25rem' }}>
      {message && <DirectionSnackbar message={message} />}
      {load ? (
        <LoadingImage />
      ) : (
        <div style={{ paddingTop: '10px' }}>
          {interventions.length > 0 && (
            <div>
              <Selected
                label="Section"
                data={interventions[0].branches.map((x) => {
                  return {
                    title: x.title,
                    value: x.idBranche,
                  };
                })}
                value={brancheSelect}
                setValue={setBrancheSelect}
                size="small"
              />
            </div>
          )}
          <div style={{ margin: '10px 0px' }}>
            <TextField
              name="question"
              size="small"
              fullWidth
              onChange={(e) => setTitle(e.target.value)}
              label="Question"
              value={title}
            />
          </div>
          <div>
            <Selected
              label="Type"
              data={typesQuestion.map((x) => {
                return {
                  title: x,
                  value: x,
                };
              })}
              value={typeSelect}
              setValue={setType}
              size="small"
            />
          </div>
          {['SELECT_ONE', 'SELECT_MANY'].includes(typeSelect) && (
            <div style={{ margin: '10px 0px' }}>
              <div style={{ display: 'flex', gap: '5px' }}>
                <input
                  value={itemchange}
                  className="input-custom"
                  onChange={(event) => setItemsChange(event.target.value)}
                  placeholder="Add item"
                  type="text"
                />
                <button
                  className="input-custom"
                  style={{ width: '20%', cursor: 'pointer' }}
                  onClick={() => {
                    setItems([...items, itemchange]);
                    setItemsChange('');
                  }}
                >
                  Add
                </button>
              </div>
              <Box
                sx={{
                  border: '2px dashed #ccc',
                  marginTop: '5px',
                  borderRadius: 2,
                  p: 2,
                  textAlign: 'center',
                  cursor: 'pointer',
                  '&:hover': { borderColor: 'primary.main' },
                }}
                onClick={() => document.getElementById('upload').click()}
              >
                <Typography variant="body2" sx={{ mb: 1 }}>
                  The file must have a column named &apos;items&apos;
                </Typography>
                <input
                  type="file"
                  name="upload"
                  id="upload"
                  onChange={readUploadFile}
                  style={{ display: 'none' }}
                />
              </Box>
              <ol>
                {items.map((x, key) => {
                  return (
                    <Typography
                      component="li"
                      sx={{ cursor: 'pointer', marginTop: '5px' }}
                      key={key}
                      onClick={() =>
                        setItems(items.filter((index) => index !== x))
                      }
                    >
                      {x}
                    </Typography>
                  );
                })}
              </ol>
            </div>
          )}
          <div style={{ margin: '10px 0px' }}>
            <Autocomplete
              multiple
              value={concerner}
              disabled={postes.length === 0 ? true : false}
              id="tags-outlined"
              onChange={(event, newValue) => {
                if (typeof newValue === 'string') {
                  setConcerner({
                    title: newValue,
                  });
                } else if (newValue && newValue.inputValue) {
                  // Create a new value from the user input
                  setConcerner({
                    title: newValue.inputValue,
                  });
                } else {
                  setConcerner(newValue);
                }
              }}
              options={postes}
              getOptionLabel={(option) => option.title}
              filterSelectedOptions
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Roles concerned"
                  placeholder="Roles concerned"
                />
              )}
            />
          </div>
          <div>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={obligatoire}
                    onChange={() => setObligatoire(!obligatoire)}
                  />
                }
                label="Check this box if the question is mandatory."
              />
            </FormGroup>
          </div>
          <div>
            <FormGroup>
              <FormControlLabel
                control={
                  <Checkbox checked={show} onChange={() => setShow(!show)} />
                }
                label="Should the question be displayed in the mobile form ?"
              />
            </FormGroup>
          </div>
          {data &&
            data.length > 0 &&
            data.filter(
              (x) =>
                ['SELECT_ONE', 'SELECT_MANY'].includes(x.types) &&
                x.items.length > 0
            ).length > 0 && (
              <div style={{ margin: '10px 0px' }}>
                <Typography>
                  Associate a condition with this question.
                </Typography>
                <AutoComplement
                  value={questionSelect}
                  setValue={setQuestionSelect}
                  options={data.filter(
                    (x) => x.types === 'SELECT_ONE' && x.items.length > 0
                  )}
                  title="Select one"
                  propr="title"
                />
                {questionSelect && (
                  <div style={{ marginTop: '10px' }}>
                    <Selected
                      label="Valeur"
                      data={questionSelect.items.map((x) => {
                        return {
                          title: x,
                          value: x,
                        };
                      })}
                      value={valueCondition}
                      setValue={setValueCondition}
                      size="small"
                    />
                  </div>
                )}
              </div>
            )}
          <div style={{ margin: '10px 0px' }}>
            <Button
              onClick={(e) => saveData(e)}
              color="primary"
              variant="contained"
              fullWidth
              disabled={send}
            >
              {dataedit ? (
                <>
                  <Edit sx={{ marginRight: '10px' }} fontSize="small" /> Edit
                </>
              ) : (
                <>
                  <Save sx={{ marginRight: '10px' }} fontSize="small" /> Save
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddQuestion;
