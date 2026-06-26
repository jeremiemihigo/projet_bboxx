import {
  Approval,
  Close,
  Delete,
  Edit,
  Message,
  Save,
} from '@mui/icons-material';
import {
  Avatar,
  Box,
  Button,
  Divider,
  Grid,
  Paper,
  TextField,
  Typography,
  useTheme,
} from '@mui/material';
import { Image, message, Space } from 'antd';
import axios from 'axios';
import imageCompression from 'browser-image-compression';
import LoadingImage from 'Control/Loading';
import _ from 'lodash';
import moment from 'moment';
import React from 'react';
import { useSelector } from 'react-redux';
import { useLocation } from 'react-router';
import {
  config,
  configfile,
  lien_file_intervention,
  lien_intervention,
} from 'static/Lien';
import Popup from 'static/Popup';
import Commentaire from './Commentaire';
import EditResponse from './EditResponse';
import Historique from './Historique';
import NonConforme from './nonConforme';
import './style.css';

function OneIntervention() {
  const location = useLocation();
  const theme = useTheme();
  const [open, setOpen] = React.useState(false);
  const [commentaire, setCommentaire] = React.useState([]);
  const [load, setLoad] = React.useState(true);
  const [data, setData] = React.useState(null);
  const [structuredData, setStructuredData] = React.useState([]);
  const [initiale, setInitiale] = React.useState();
  const user = useSelector((state) => state.user.user);
  const [questionSelect, setQuestionSelect] = React.useState();
  const [questionRestant, setQuestionRestante] = React.useState(null);

  const [openn, setOpenN] = React.useState(false);

  const onclickPopup = (d) => {
    setQuestionSelect(d);
    setOpen(true);
  };
  const [editQuestion, setEditQuestion] = React.useState();

  const loadingData = async () => {
    try {
      const res = await axios.get(
        `${lien_intervention}/readOneIntervention/${location.state}`,
        config
      );
      if (res.status === 200) {
        const lescle = Object.keys(res.data);
        const others = {};
        for (let i = 0; i < lescle.length; i++) {
          if (lescle[i].startsWith('ques')) {
            others[lescle[i]] = res.data[lescle[i]].value;
          }
        }
        setInitiale(others);
        setCommentaire(res.data.commentaire);
        setData(res.data);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoad(false);
    }
  };

  React.useEffect(() => {
    loadingData();
  }, [location.state]);

  React.useEffect(() => {
    if (!data) return;

    const branches = data.branches?.branches || [];
    const questions = data.formulaire || [];

    const result = branches.map((branche) => ({
      ...branche,
      questions: questions
        .filter((q) => q.idBranche === branche.idBranche)
        .map((q) => ({
          ...q,
          reponse: data[q.id],
        })),
    }));

    setStructuredData(result);
  }, [data]);

  const returnComment = (id) => {
    return _.filter(commentaire, { idQuestion: id });
  };

  const [messageApi, contextHolder] = message.useMessage();
  const success = (texte, type) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type: '' + type,
      content: '' + texte,
      duration: 15,
    });
  };
  const sendValidation = async (statut) => {
    try {
      setLoad(true);
      const valuequestions = Object.keys(initiale);
      const questionObligatoire = data.formulaire.filter(
        (x) =>
          (x.obligatoire && !x.condition && !x.reponse) ||
          (x.condition &&
            valuequestions.includes(x.condition.idQuestion) &&
            initiale[x.condition.idQuestion] === x.condition.value)
      );
      const questionRestant = [];
      for (let i = 0; i < questionObligatoire.length; i++) {
        if (
          valuequestions.filter((x) => x === questionObligatoire[i].id)
            .length === 0 ||
          initiale[questionObligatoire[i].id] === ''
        ) {
          questionRestant.push(questionObligatoire[i].id);
        }
      }
      if (questionRestant.length > 0 || valuequestions.length === 0) {
        const noselect =
          valuequestions.length === 0
            ? questionObligatoire.map((x) => x.id)
            : questionRestant;
        setQuestionRestante(noselect);
        success('Quelques questions ne sont pas encore répondues', 'error');
        setLoad(false);
      } else {
        const response = await axios.post(
          `${lien_intervention}/validation_ticket`,
          {
            id: data.ticket.idPlainte,
            codeAgent: data.ticket.technicien.codeTech,
            statut,
          },
          config
        );
        if (response.status === 200) {
          loadingData();
          success('Done', 'success');
          setLoad(false);
        } else {
          success(response.data, 'error');
        }
      }
    } catch (error) {
      success(error.message, 'error');
    }
  };
  const returnBg = (type) => {
    switch (type) {
      case 'SYNCHRONISER':
        return theme.palette.info.main;
      case 'PLANIFIER':
        return theme.palette.primary.main;
      case 'DEMARRER':
        return theme.palette.secondary.main;
      case 'SUSPENDRE':
        return theme.palette.warning.main;
      case 'TERMINER':
        return theme.palette.secondary.main;
      case 'VALIDER':
        return theme.palette.success.main;
      case 'NON_CONFORME':
        return theme.palette.error.main;
      default:
        return theme.palette.error.main;
    }
  };
  const onchangeInput = (event) => {
    const { name, value } = event.target;
    setInitiale({
      ...initiale,
      [name]: value,
    });
  };
  const onchangeMany = (idQuestion, valeur) => {
    const current = initiale[idQuestion];
    if (Array.isArray(current)) {
      setInitiale((prev) => ({
        ...prev,
        [idQuestion]: current.includes(valeur)
          ? current.filter((x) => x !== valeur)
          : [...current, valeur],
      }));
    } else {
      setInitiale((prev) => ({
        ...prev,
        [idQuestion]: [valeur],
      }));
    }
  };
  const handleFileUpload = async (image, id) => {
    if (!image) return;
    try {
      // Taille en MB réelle
      const maxSizeMB = image.size / (1024 * 1024);
      const options = {
        maxSizeMB: maxSizeMB > 1 ? 1 : maxSizeMB, // minimum 1MB
        useWebWorker: true,
        initialQuality: 0.8,
      };
      const compressedFile = await imageCompression(image, options);
      setInitiale((prev) => ({
        ...prev,
        [id]: compressedFile,
      }));
    } catch (error) {
      console.error('Erreur lors de la compression:', error);
    }
  };

  const sendData = async () => {
    try {
      setLoad(true);
      const valuequestions = Object.keys(initiale);
      const questionObligatoire = data.formulaire.filter(
        (x) =>
          x.concerne.includes(user.poste?.[0]?.id) &&
          ((x.obligatoire && !x.condition && !x.reponse) ||
            (x.condition &&
              valuequestions.includes(x.condition.idQuestion) &&
              initiale[x.condition.idQuestion] === x.condition.value))
      );
      const questionRestant = [];
      for (let i = 0; i < questionObligatoire.length; i++) {
        if (
          valuequestions.filter((x) => x === questionObligatoire[i].id)
            .length === 0 ||
          initiale[questionObligatoire[i].id] === ''
        ) {
          questionRestant.push(questionObligatoire[i].id);
        }
      }
      if (questionRestant.length > 0 || valuequestions.length === 0) {
        const noselect =
          valuequestions.length === 0
            ? questionObligatoire.map((x) => x.id)
            : questionRestant;
        setQuestionRestante(noselect);
        success('Veuillez renseigner les champs obligatoire', 'error');
        setLoad(false);
      } else {
        const formData = new FormData();

        Object.entries(initiale).forEach(([key, value]) => {
          if (value instanceof File) {
            formData.append(key, value);
          } else if (Array.isArray(value)) {
            formData.append(key, value.join(','));
          } else {
            formData.append(key, value);
          }
        });
        formData.append('ticket', data.ticket.idPlainte);
        formData.append('nom', user.nom);
        const response = await axios.post(
          `${lien_intervention}/submit_intervention`,
          formData,
          configfile
        );
        if (response.status === 200) {
          success('Done', 'success');
          loadingData();
          setLoad(false);
        } else {
          success(response.data, 'warning');
          setLoad(false);
        }
      }
    } catch (error) {
      success(error.message, 'warning');
      setLoad(false);
    } finally {
      setLoad(false);
    }
  };

  const deleteImage = async (q) => {
    const imgdelete = q.reponse.value;
    const question = q.id;
    try {
      if (data.statut === 'VALIDER') {
        success('Le ticket est déjà validé', 'warning');
        return;
      }
      if (!q.concerne?.includes(user.poste?.[0]?.id)) {
        success('You do not have access to edit this question', 'warning');
        return;
      }
      const response = await axios.post(
        `${lien_intervention}/deleteImageIntervention`,
        {
          imgdelete,
          ticket: data.ticket.idPlainte,
          question,
        }
      );
      if (response.status === 200) {
        success('Done', 'success');
        loadingData();
      } else {
        success(JSON.stringify(response.data), 'warning');
      }
    } catch (error) {
      if (error) {
        console.log('Error');
      }
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      {load && <LoadingImage />}
      {contextHolder}
      {!load && data && initiale && user && (
        <>
          <Paper
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              background: returnBg(data.statut),
              alignItems: 'center',
              marginBottom: '10px',
              padding: '10px',
            }}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '10px',
              }}
            >
              <Typography fontWeight="bold">
                {data.typeplainte.title}
              </Typography>
              <Typography>
                Ticket: <b>{data.ticket.idPlainte}</b>
              </Typography>
              <Typography>
                Customer: <b>{data.ticket.codeclient}</b>
              </Typography>
              <Typography>
                Technicien: <b>{data.ticket.technicien.codeTech}</b>
              </Typography>
              <Typography>
                Created:
                <b>{moment(data.createdAt).format('DD MMM YYYY HH:mm')}</b>
              </Typography>
              <Typography
                sx={{
                  bgcolor: 'white',
                  px: 1,
                  borderRadius: 1,
                }}
              >
                {data.statut}
              </Typography>
            </div>
            <div style={{ display: 'flex' }}>
              <Historique data={data.historique} />
            </div>
          </Paper>

          {/* SECTIONS */}
          <Grid container>
            <Grid item lg={2}></Grid>
            <Grid item lg={8}>
              <Grid container spacing={2}>
                {structuredData.map((branche, cle) => (
                  <Grid item xs={12} md={12} key={cle}>
                    <Paper
                      elevation={3}
                      sx={{
                        p: 2,
                        borderRadius: 3,
                        borderTop: `4px solid ${theme.palette.primary.main}`,
                      }}
                    >
                      {/* SECTION TITLE */}
                      <Typography
                        variant="h6"
                        sx={{
                          fontWeight: 'bold',
                          color: theme.palette.primary.main,
                          mb: 1,
                        }}
                      >
                        {branche.title}
                      </Typography>

                      <Divider sx={{ mb: 2 }} />
                      {branche.questions.map((q, la) => {
                        // const hasAccess =
                        //   q.concerne?.includes(user.poste?.[0]?.id) ||
                        //   user.roles?.[0]?.idRole === 'XU29J' ||
                        //   user.fonction === 'superUser';

                        return (
                          <Box key={la} sx={{ mb: 3 }}>
                            {q.reponse && (
                              <Typography
                                onClick={() => onclickPopup(q)}
                                sx={{
                                  fontWeight: 600,
                                  cursor: 'pointer',
                                  display: 'flex',
                                  alignItems: 'center',
                                  gap: 1,
                                }}
                              >
                                {q.title} <Message fontSize="small" />
                              </Typography>
                            )}

                            {q.reponse ? (
                              <>
                                {q.reponse.types !== 'IMAGE' ? (
                                  <>
                                    <Grid
                                      sx={{
                                        mt: 1,
                                        p: 1.5,
                                        backgroundColor:
                                          theme.palette.grey[100],
                                        borderRadius: 2,
                                        borderLeft: `3px solid ${theme.palette.info.main}`,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'space-between',
                                        position: 'rela',
                                      }}
                                    >
                                      <Typography component={'span'}>
                                        {q.reponse.value}
                                      </Typography>

                                      {data.statut !== 'VALIDER' && (
                                        <Edit
                                          fontSize="small"
                                          sx={{ cursor: 'pointer' }}
                                          onClick={() => {
                                            setEditQuestion(q);
                                            setQuestionSelect();
                                            setOpen(true);
                                          }}
                                        />
                                      )}
                                    </Grid>
                                    {q.reponse.nom && (
                                      <p
                                        style={{
                                          margin: '0px 0px 0px 10px',
                                          padding: '0px',
                                          fontSize: '11px',
                                        }}
                                      >
                                        Saved by :
                                        <span style={{ fontWeight: 'bolder' }}>
                                          {q.reponse.nom}
                                        </span>
                                      </p>
                                    )}
                                  </>
                                ) : (
                                  <Box
                                    mt={1}
                                    sx={{
                                      display: 'flex',
                                      alignItems: 'center',
                                      justifyContent: 'space-between',
                                    }}
                                  >
                                    <Space size={12}>
                                      <Image
                                        style={{
                                          width: '100%',
                                          maxHeight: '200px',
                                          objectFit: 'cover',
                                          borderRadius: '10px',
                                        }}
                                        src={`${lien_file_intervention}/${q.reponse.value}`}
                                      />
                                    </Space>
                                    {data.statut !== 'VALIDER' && (
                                      <Button
                                        variant="contained"
                                        color="error"
                                        sx={{ zIndex: 100 }}
                                      >
                                        <Delete
                                          fontSize="small"
                                          onClick={() => deleteImage(q)}
                                        />
                                      </Button>
                                    )}
                                  </Box>
                                )}
                                {returnComment(q.id).length > 0 && (
                                  <Box mt={1.5} pl={1}>
                                    <Typography
                                      variant="caption"
                                      sx={{
                                        fontWeight: 'bold',
                                        color: theme.palette.success.main,
                                      }}
                                    >
                                      💬 Commentaires
                                    </Typography>

                                    {returnComment(q.id).map((x, key) => (
                                      <Paper
                                        key={key}
                                        sx={{
                                          mt: 1,
                                          p: 1,
                                          borderRadius: 2,
                                          backgroundColor: '#f6fff8',
                                          borderLeft: `3px solid ${theme.palette.success.main}`,
                                        }}
                                      >
                                        <Box display="flex" gap={1}>
                                          <Avatar
                                            sx={{ width: 24, height: 24 }}
                                          >
                                            {x.saved_by?.charAt(0)}
                                          </Avatar>

                                          <Box>
                                            <Typography
                                              variant="caption"
                                              fontWeight="bold"
                                            >
                                              {x.saved_by}
                                            </Typography>

                                            <Typography variant="body2">
                                              {x.commentaire}
                                            </Typography>

                                            <Typography
                                              variant="caption"
                                              color="text.secondary"
                                            >
                                              {moment(x.createdAt).fromNow()}
                                            </Typography>
                                          </Box>
                                        </Box>
                                      </Paper>
                                    ))}
                                  </Box>
                                )}
                              </>
                            ) : (
                              <>
                                {(!q.condition ||
                                  (q.condition &&
                                    initiale?.[q.condition.idQuestion] &&
                                    initiale?.[q.condition.idQuestion] ===
                                      q.condition.value)) && (
                                  <>
                                    <Typography
                                      onClick={() => onclickPopup(q)}
                                      sx={{
                                        fontWeight: 600,
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: 1,
                                      }}
                                    >
                                      {q.title} <Message fontSize="small" />
                                    </Typography>
                                    {['TEXTE', 'DATE'].includes(q.types) && (
                                      <Grid>
                                        <TextField
                                          name={q.id}
                                          size="small"
                                          onChange={(event) =>
                                            onchangeInput(event)
                                          }
                                          fullWidth
                                          label=""
                                        />
                                      </Grid>
                                    )}
                                    {q.types === 'IMAGE' && (
                                      <Box mt={1}>
                                        <input
                                          type="file"
                                          id={q.id}
                                          accept=".jpg, .jpeg, .png"
                                          onChange={(e) =>
                                            handleFileUpload(
                                              e.target.files[0],
                                              q.id
                                            )
                                          }
                                        />
                                      </Box>
                                    )}
                                    {q.types === 'SELECT_ONE' && (
                                      <select
                                        onChange={(e) =>
                                          setInitiale({
                                            ...initiale,
                                            [q.id]: e.target.value,
                                          })
                                        }
                                        className="select-custom"
                                      >
                                        <option value="">
                                          Choisir une option
                                        </option>
                                        {q.items.map((index, key) => {
                                          return (
                                            <option value={index} key={key}>
                                              {index}
                                            </option>
                                          );
                                        })}
                                      </select>
                                    )}
                                    {q.types === 'SELECT_MANY' && (
                                      <>
                                        {q.items.map((item, key) => (
                                          <label
                                            className="checkbox-wrapper"
                                            key={key}
                                          >
                                            <input
                                              value={item}
                                              type="checkbox"
                                              className="checkbox-custom"
                                              onChange={(e) =>
                                                onchangeMany(
                                                  q.id,
                                                  e.target.value
                                                )
                                              }
                                            />
                                            <span className="checkbox-label">
                                              {item}
                                            </span>
                                          </label>
                                        ))}
                                      </>
                                    )}
                                    {questionRestant?.includes(q.id) && (
                                      <p
                                        style={{
                                          color: 'red',
                                          fontSize: '12px',
                                          padding: '0px',
                                          marginTop: '10px',
                                          fontWeight: 'bolder',
                                        }}
                                      >
                                        This field is required
                                      </p>
                                    )}
                                  </>
                                )}
                              </>
                              // <Typography variant="caption" color="text.secondary">
                              //   Pas de réponse
                              // </Typography>
                            )}
                          </Box>
                        );
                      })}
                    </Paper>
                  </Grid>
                ))}
              </Grid>
              {data.checking_non_conforme && (
                <Paper
                  elevation={3}
                  sx={{
                    p: 2,
                    marginTop: '10px',
                    borderRadius: 2,
                    backgroundColor: '#f9fafb',
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{ fontWeight: 'bold', mb: 1 }}
                  >
                    📝 Commentaire
                  </Typography>

                  <Typography variant="body2" sx={{ mb: 2 }}>
                    {data.checking_non_conforme.commentaire}
                  </Typography>

                  <Typography variant="body2" color="text.secondary">
                    👤 Vérifié par :{' '}
                    <strong>{data.checking_non_conforme.name}</strong>
                  </Typography>

                  <Typography variant="caption" color="text.secondary">
                    ⏰{' '}
                    {moment(data.checking_non_conforme.time).format(
                      'YYYY-MM-DD HH:mm'
                    )}
                  </Typography>
                </Paper>
              )}
              <Grid></Grid>
              {user && user.roles.length > 0 && (
                <Box display="flex" gap={2} mt={2}>
                  {initiale && data.statut !== 'VALIDER' && (
                    <Button
                      variant="contained"
                      color="primary"
                      onClick={() => sendData()}
                    >
                      <Save fontSize="small" />{' '}
                      <span style={{ marginLeft: '10px' }}>
                        Save modifications
                      </span>
                    </Button>
                  )}
                  {!['SYNCHRONISER', 'PLANIFIER', 'VALIDER'].includes(
                    data.statut
                  ) &&
                    (user.roles[0].idRole === 'XU29J' ||
                      user.fonction === 'superUser') && (
                      <Button
                        variant="contained"
                        color="primary"
                        onClick={() => sendValidation('VALIDER')}
                      >
                        <Approval fontSize="small" /> Valider
                      </Button>
                    )}
                  {(data.statut === 'TERMINER' || data.statut === 'CORRIGER') &&
                    (user.roles[0].idRole === 'XU29J' ||
                      user.fonction === 'superUser') && (
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => setOpenN(true)}
                      >
                        <Close fontSize="small" /> NON CONFORME
                      </Button>
                    )}
                  {user.fonction === 'superUser' &&
                    data.statut === 'VALIDER' && (
                      <Button
                        variant="contained"
                        color="error"
                        onClick={() => setOpenN(true)}
                      >
                        <Close fontSize="small" /> DEVALIDER
                      </Button>
                    )}
                </Box>
              )}
            </Grid>
            <Grid item lg={2}></Grid>
          </Grid>
        </>
      )}
      {data && (
        <Popup open={openn} setOpen={setOpenN} title="Feedback">
          <NonConforme
            ticket={[location.state]}
            codeAgent={[data.ticket.technicien.codeTech]}
          />
        </Popup>
      )}

      {questionSelect && (
        <Popup open={open} setOpen={setOpen} title="Commentaire">
          <Commentaire
            q={questionSelect}
            commentaire={commentaire}
            ticket={data.ticket.idPlainte}
            setCommentaire={setCommentaire}
          />
        </Popup>
      )}
      {editQuestion && (
        <Popup open={open} setOpen={setOpen} title="Edit one">
          <EditResponse
            dataedit={editQuestion}
            data={data.formulaire}
            ticket={data.ticket.idPlainte}
            loadingData={loadingData}
          />
        </Popup>
      )}
    </Box>
  );
}

export default OneIntervention;
