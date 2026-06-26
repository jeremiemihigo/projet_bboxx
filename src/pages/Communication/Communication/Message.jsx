// Correction pour toujours utiliser le nom correct du fichier lors du drop ET lors des opérations (affichage icône import ou preview).
// On va s'assurer que getFileName retourne bien le nom du fichier, qu'il vienne du File natif ou d'une représentation custom.
// getFileName remonte dans le code d'affichage, donc ajoutons une fonction utilitaire solide ici :

function getFileName(file) {
  // Si c'est un File standard (objet File du navigateur)
  if (file && typeof file.name === 'string') {
    return file.name;
  }
  // Parfois, il arrive qu'on stocke l'objet sous { originalname: "..." }
  if (file && typeof file.originalname === 'string') {
    return file.originalname;
  }
  // Fallback pour objets avec .filename
  if (file && typeof file.filename === 'string') {
    return file.filename;
  }
  // S'il reste une URL dans le preview, essayons d'en tirer le nom de fichier
  if (file && typeof file.preview === 'string') {
    try {
      const url = new URL(file.preview);
      return decodeURIComponent(url.pathname.split('/').pop());
    } catch {
      /* ignore parse errors */
    }
  }
  // Fallback inconnu
  return 'fichier';
}
import { AttachFile, Send } from '@mui/icons-material';
import {
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemButton,
  ListItemText,
  Typography,
} from '@mui/material';
import axios from 'axios';
import LoadingImage from 'Control/Loading';
import moment from 'moment';
import { useEffect, useRef, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  communication,
  configfile,
  lien_file_communication,
  lien_profile,
} from 'static/Lien';
import Popup from 'static/Popup';
import './messaging.css';
import ReturnIcon from './returnIcon';

function stripHtml(html) {
  const temp = document.createElement('div');
  temp.innerHTML = html;
  return temp.textContent || temp.innerText || '';
}
const returnNameAgent = (message) => {
  if (message.agent_terrain.length > 0) {
    return message.agent_terrain[0].nom;
  }
  if (message.agent_admin.length > 0) {
    return message.agent_admin[0].nom;
  }
};
function Communication({ concerne }) {
  const user = useSelector((state) => state.user.user);
  const [send, setSend] = useState(false);
  const [messages, setMessages] = useState([]);
  const [load, setLoad] = useState(true);
  const loadingRecent = async () => {
    try {
      setLoad(true);
      const response = await axios.get(
        `${communication}/readCommentMessage/${concerne.idMail}`
      );
      if (response.status === 200) {
        setMessages(response.data);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    const initialize = async () => {
      await loadingRecent();
      setLoad(false);
    };
    initialize();
  }, [concerne]);
  // const [reponseto, setReponseto] = useState("");

  const [attachments, setAttachments] = useState([]);

  const onDrop = (acceptedFiles) => {
    const files = acceptedFiles.map((file) =>
      Object.assign(file, {
        preview: file.type.startsWith('image/')
          ? URL.createObjectURL(file)
          : null,
      })
    );
    setAttachments((prev) => [...prev, ...files]);
  };

  const { getRootProps, getInputProps, open } = useDropzone({
    accept: {
      'image/*': [],
      'application/pdf': [],
      'application/msword': [],
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document':
        [],
      'application/vnd.ms-excel': [],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': [],
    },
    onDrop,
    noClick: true, // on gère nous-même le bouton "Joindre un fichier"
  });

  const [newMessage, setNewMessage] = useState('');
  // const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    setSend(true);
    if (!newMessage.trim() && attachments.length === 0) return;

    const formData = new FormData();
    formData.append('content', newMessage);
    formData.append('concerne', '');
    formData.append('idMail', concerne.idMail);
    formData.append('codeAgent', user.codeAgent);
    formData.append('fonction', user.fonction);
    attachments.forEach((file) => {
      formData.append('files', file);
    });
    const response = await axios.post(
      `${communication}/sendcommentaire`,
      formData,
      configfile
    );

    setMessages((prev) => [...prev, response.data]);
    setNewMessage('');
    setAttachments([]);
    setSend(false);
  };

  const returnIconName = (file) => {
    return (
      <div className="flexcontent">
        {file.mimetype.startsWith('image/') ? (
          <img
            src={lien_file_communication + '/' + file.filename}
            alt={file.originalname}
            className="wa-image-file"
            style={{
              maxWidth: 120,
              maxHeight: 30,
              marginRight: '10px',
              borderRadius: '7px',
              boxShadow: '0 2px 6px rgba(0,0,0,0.08)',
              objectFit: 'cover',
            }}
          />
        ) : (
          <div
            style={{
              width: 20,
              height: 20,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: '10px',
            }}
          >
            <ReturnIcon
              originalname={file.originalname}
              width={20}
              height={20}
            />
          </div>
        )}
        <div>
          <p
            style={{
              color: '#075e54',
              fontWeight: 500,
              textDecoration: 'none',
              fontSize: '15px',
              padding: '0px',
              margin: '0px',
              textTransform: 'none',
            }}
          >
            {file.originalname.length > 24
              ? file.originalname.slice(0, 20) + '...'
              : file.originalname}
          </p>
          <div
            style={{
              fontSize: '12px',
              color: '#888',
              marginTop: 2,
            }}
          >
            {(file.size && `${(file.size / 1024).toFixed(1)} ko`) || ''}
          </div>
        </div>
      </div>
    );
  };
  const [openpop, setOpenPop] = useState(false);
  return (
    <div className="communication-container" {...getRootProps()}>
      <input {...getInputProps()} />

      <div className="communication-header">
        <div className="contact-info">
          <div className="contact-details">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '10px',
              }}
            >
              <p className="object">{concerne.object}</p>
              <Typography
                sx={{ cursor: 'pointer' }}
                component="p"
                onClick={() => setOpenPop(true)}
              >
                Recipient : {concerne.destinataires.length}
              </Typography>
            </div>

            <p className="content">{stripHtml(concerne.content)}</p>

            {concerne.filename.length > 0 && (
              <div className="flexcontent">
                {concerne.filename.map((index, key) => {
                  return <div key={key}>{returnIconName(index)}</div>;
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Zone d'affichage des messages façon WhatsApp */}
      <div
        className="communication-messages"
        style={{
          padding: '16px',
          background: '#ece5dd',
          minHeight: '300px',
          overflowY: 'auto',
          borderRadius: '12px 12px 0 0',
          marginBottom: '8px',
        }}
      >
        {load && <LoadingImage />}
        {!load &&
          messages.map((message, index) => {
            const isMe = user && user.codeAgent === message.codeAgent;
            return (
              <div
                key={index}
                className={`wa-message-bubble ${isMe ? 'wa-me' : 'wa-other'}`}
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isMe ? 'flex-end' : 'flex-start',
                  marginBottom: 12,
                }}
              >
                <div
                  className="wa-bubble"
                  style={{
                    background: isMe ? '#dcf8c6' : '#fff',
                    color: '#222',
                    borderRadius: '14px',
                    boxShadow: '0 1px 1px rgba(0,0,0,0.05)',
                    padding: '10px 12px',
                    maxWidth: '70%',
                    display: 'flex',
                    flexDirection: 'column',
                    position: 'relative',
                  }}
                >
                  <span
                    style={{
                      padding: '0px',
                      margin: '0px',
                      fontWeight: 'bolder',
                    }}
                  >
                    {isMe ? 'Vous' : returnNameAgent(message)}
                  </span>
                  {message.filename && message.filename.length > 0 && (
                    <div
                      className="wa-files"
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        marginBottom: message.content ? '3px' : 0,
                      }}
                    >
                      {message.filename.map((file, key) => (
                        <Link
                          to={lien_file_communication + '/' + file.filename}
                          key={key}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <div
                            className="wa-file-item"
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              background: '#f6f6f6',
                              borderRadius: '8px',
                              padding: '6px',
                              marginBottom: 2,
                              gap: 8,
                            }}
                          >
                            {returnIconName(file)}
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                  {message.content && (
                    <span style={{ fontSize: '15px', wordBreak: 'break-word' }}>
                      {message.content}
                    </span>
                  )}
                  <span
                    className="wa-time"
                    style={{
                      fontSize: '11px',
                      color: '#999',
                      alignSelf: 'flex-end',
                      marginTop: '2px',
                    }}
                  >
                    {moment(message.createdAt).subtract(1, 'day').calendar()}
                  </span>
                </div>
              </div>
            );
          })}
      </div>

      {attachments.length > 0 && (
        <div className="flexcontent">
          {attachments.map((file, key) => {
            return (
              <div key={key} style={{ width: `${100 / attachments.length}%` }}>
                {file.preview ? (
                  <img
                    src={file.preview}
                    alt=""
                    style={{
                      width: '100%',
                      height: 80,
                      objectFit: 'cover',
                      borderRadius: 4,
                    }}
                  />
                ) : (
                  <ReturnIcon
                    originalname={getFileName(file)}
                    width={25}
                    height={25}
                  />
                )}

                <div>
                  <p>{getFileName(file)}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <form
        className="communication-input-container"
        onSubmit={handleSendMessage}
      >
        <div className="communication-input-wrapper">
          <label
            htmlFor="communication-file-input"
            className="attachment-btn"
            style={{ cursor: 'pointer' }}
          >
            <AttachFile fontSize="small" />
            <input
              id="communication-file-input"
              type="file"
              style={{ display: 'none' }}
              onClick={open}
            />
          </label>
          <textarea
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Tapez votre message..."
            className="communication-input"
            // onFocus={() => setIsTyping(true)}
            // onBlur={() => setIsTyping(false)}
          />

          <button
            type="submit"
            className="communication-send-btn"
            disabled={!newMessage.trim() || send}
          >
            {send ? 'sending...' : <Send fontSize="small" />}
          </button>
        </div>
      </form>
      <Popup
        open={openpop}
        setOpen={setOpenPop}
        title="All super users will see this message, including the selected list."
      >
        <List
          dense
          sx={{ width: '100%', maxWidth: 360, bgcolor: 'background.paper' }}
        >
          {concerne.destinataires.map((index, value) => {
            const labelId = `checkbox-list-secondary-label-${value}`;
            return (
              <ListItem key={value} disablePadding>
                <ListItemButton>
                  <ListItemAvatar>
                    <Avatar
                      alt={`Avatar n°${value + 1}`}
                      src={`${lien_profile}/${index.filename}`}
                    />
                  </ListItemAvatar>
                  <ListItemText
                    id={labelId}
                    primary={index.nom}
                    secondary={`username : ${index.codeAgent}`}
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>
      </Popup>
    </div>
  );
}

export default Communication;
