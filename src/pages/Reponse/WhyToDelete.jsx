import { Button } from '@mui/material';
import { message } from 'antd';
import axios from 'axios';
import AutoComplement from 'Control/AutoComplet';
import React from 'react';
import { config, lien } from 'static/Lien';

function WhyToDelete({ id }) {
  const [messageApi, contextHolder] = message.useMessage();
  const [load, setLoad] = React.useState(true);
  const [feedback, setFeedback] = React.useState();
  const [feedbackSelect, setFeedbackSelect] = React.useState('');

  const success = (texte, type) => {
    messageApi.open({
      type,
      content: texte,
      duration: 5,
    });
  };
  const loadingPeriodes = async () => {
    try {
      const response = await axios.get(lien + '/readParametre', config);
      if (response.status === 200) {
        setFeedback(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      setLoad(true);
      await loadingPeriodes();
    };
    initialize();
  }, []);
  const functDelete = async () => {
    try {
      if (feedbackSelect !== '') {
        const response = await axios.post(
          lien + '/deletedemande',
          {
            message: feedbackSelect?.title,
            id: id.idDemande,
            concerne: feedbackSelect?.concerne
              ? feedbackSelect?.concerne
              : 'agent',
          },
          config
        );
        if (response.status === 200) {
          success('Done', 'success');
          setFeedbackSelect('');
        } else {
          success('' + response.data, 'error');
        }
      }
    } catch (error) {
      success('' + error, 'error');
    }
  };
  return (
    <div style={{ width: '20rem' }}>
      {contextHolder}
      {load ? (
        <p style={{ textAlign: 'center' }}>Loading...</p>
      ) : (
        <>
          <div style={{ marginTop: '10px' }}>
            {feedback &&
              feedback[0]?.feedbackvm &&
              feedback[0]?.feedbackvm.length > 0 && (
                <>
                  <AutoComplement
                    value={feedbackSelect}
                    setValue={setFeedbackSelect}
                    title="Raison"
                    propr="title"
                    options={feedback[0]?.feedbackvm}
                  />
                  <div style={{ marginTop: '10px' }}>
                    <Button
                      fullWidth
                      onClick={() => functDelete()}
                      variant="contained"
                      color="primary"
                    >
                      Valider
                    </Button>
                  </div>
                </>
              )}
          </div>
        </>
      )}
    </div>
  );
}

export default WhyToDelete;
