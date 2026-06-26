// material-ui
import { Button, Flex, message } from 'antd';
import * as React from 'react';
// third party

import { Edit } from '@mui/icons-material';
import { TextField, Typography } from '@mui/material';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import Slide from '@mui/material/Slide';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { lien } from 'static/Lien';

// project import

// assets
const Transition = React.forwardRef(function Transition(props, ref) {
  return <Slide direction="up" ref={ref} {...props} />;
});
// ============================|| FIREBASE - LOGIN ||============================ //

const NouvelleInscription = () => {
  const [open, setOpen] = React.useState(true);
  const userConnect = useSelector((state) => state.user?.user);
  const [password, setPassword] = React.useState({ first: '', second: '' });
  const [load, setLoad] = React.useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const successAlert = (texte, type) => {
    navigator.clipboard.writeText(texte);
    messageApi.open({
      type: '' + type,
      content: '' + texte,
      duration: 15,
    });
  };
  const sendData = async (e) => {
    e.preventDefault();
    setLoad(true);
    try {
      if (password.first !== password.second) {
        successAlert("Le mot de passe n'est pas conforme", 'warning');
      } else {
        const response = await axios.put(lien + '/userAdmin', {
          codeAgent: userConnect && userConnect.codeAgent,
          nouvelle: password.first,
        });
        if (response.status === 200) {
          setOpen(false);
          setLoad(false);
        } else {
          successAlert(JSON.stringify(response.data), 'warning');
          setLoad(false);
        }
      }
    } catch (error) {
      successAlert(JSON.stringify(error.message), 'warning');
      setLoad(false);
    }
  };
  return (
    <Dialog
      open={open}
      TransitionComponent={Transition}
      keepMounted
      aria-describedby="alert-dialog-slide-description"
    >
      {contextHolder}
      <DialogTitle>
        <Typography component="p" sx={{ fontSize: '12px' }}>
          Modifiez le mot de passe par défaut
        </Typography>
      </DialogTitle>
      <DialogContent>
        <div style={{ marginBottom: '10px' }}>
          <TextField
            type="password"
            variant="outlined"
            label="Mot de passe"
            onChange={(e) =>
              setPassword({
                ...password,
                first: e.target.value,
              })
            }
          />
        </div>
        <div style={{ marginBottom: '10px' }}>
          <TextField
            type="password"
            variant="outlined"
            label="Repeter le mot de passe"
            onChange={(e) =>
              setPassword({
                ...password,
                second: e.target.value,
              })
            }
          />
        </div>
        <Flex vertical gap="small" style={{ width: '100%' }}>
          <Button
            disabled={load}
            onClick={(e) => sendData(e)}
            type="primary"
            block
          >
            <Edit fontSize="small" />
            <span style={{ marginLeft: '10px' }}>Modifier</span>
          </Button>
        </Flex>
      </DialogContent>
    </Dialog>
  );
};

export default NouvelleInscription;
