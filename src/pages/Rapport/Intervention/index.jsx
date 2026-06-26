import { Search } from '@mui/icons-material';
import {
  Button,
  CircularProgress,
  Grid,
  Paper,
  Typography,
} from '@mui/material';
import { Input } from 'antd';
import axios from 'axios';
import moment from 'moment';
import React from 'react';
import ExcelButton from 'static/ExcelButton';
import { config, lien_intervention } from 'static/Lien';
import Selected from 'static/Select';
import './style.css';

const supplement = [
  'ticket',
  'customer_id',
  'customer_name',
  'technicien',
  'technicien_name',
  'shop',
  'statut',
  'type_complaint',
  'sla',
  'checking_by',
  'date_checking',
  'date_correction',
  'createdAt',
  'end_completion',
  'first_verification',
];

function ReportIntervention() {
  const [dates, setDates] = React.useState({ debut: '', fin: '' });
  const [data, setData] = React.useState();
  const [load, setLoad] = React.useState(true);
  const [intervention, setIntervention] = React.useState('');
  //rapportIntervention
  const searchData = async () => {
    try {
      setLoad(true);

      const response = await axios.post(
        `${lien_intervention}/rapportIntervention`,
        { ...dates, intervention },
        config
      );

      if (response.status === 200) {
        const supplementaires = supplement.map((x) => ({
          id: x,
          indexation: 0,
          title: x,
        }));

        const questions = [
          ...supplementaires,
          ...(response.data?.questions || []),
        ];

        const actions = response.data?.actions || [];
        const donner = [];

        const returnReponse = (q, plage) => {
          return plage?.[q]?.value || '';
        };

        for (let i = 0; i < actions.length; i++) {
          const onData = {};

          const {
            plainte = {},
            technicien = {},
            statut,
            intervention,
            checking_validation,
            end_completion,
            date_correction,
            ticket,
            first_verification,
          } = actions[i];
          for (let y = 0; y < questions.length; y++) {
            const q = questions[y];
            onData[q.title] = returnReponse(q.id, actions[i]);
          }
          onData.ticket = ticket;
          onData.customer_id = plainte.codeclient || '';
          onData.customer_name = plainte.nomClient || '';
          onData.technicien = technicien.codeAgent || '';
          onData.technicien_name = technicien.nom || '';
          onData.statut = statut || '';
          onData.type_complaint = intervention.title || '';
          onData.shop = plainte.shop || '';
          onData.sla = plainte.delai || '';
          onData.createdAt = plainte.createdAt;

          if (end_completion) {
            onData.end_completion =
              moment(end_completion).format('YYYY-MM-DD HH:MM');
          }
          if (first_verification) {
            onData.first_verification =
              moment(first_verification).format('YYYY-MM-DD HH:MM');
          }
          if (checking_validation) {
            onData.checking_by = checking_validation.name || '';
            onData.date_checking = checking_validation
              ? moment(checking_validation.time).format('YYYY-MM-DD HH:MM')
              : '';
          }
          onData.date_correction = date_correction
            ? moment(date_correction).format('YYYY-MM-DD HH:MM')
            : '';

          donner.push(onData);
        }

        setData({
          donner,
          questions,
        });
      }
    } catch (error) {
      console.error('Erreur lors de la récupération :', error);
    } finally {
      setLoad(false);
    }
  };
  const [interventions, setInterventions] = React.useState([]);
  const loading = async () => {
    try {
      setLoad(true);
      const response = await axios.get(
        `${lien_intervention}/readIntervention/all`,
        config
      );
      if (response.status === 200) {
        setInterventions(response.data);
        setLoad(false);
      }
    } catch (error) {
      console.log(error);
    }
  };
  React.useEffect(() => {
    const initialize = async () => {
      await loading();
    };
    initialize();
  }, []);
  const returnFileName = () => {
    if (intervention && interventions.length > 0) {
      if (intervention === 'all') {
        return `Report from ${dates.debut} to ${dates.fin}.xlsx`;
      } else {
        const types = interventions.filter((x) => x.id === intervention)[0]
          .title;
        return `${types} from ${dates.debut} to ${dates.fin}.xlsx`;
      }
    }
  };
  return (
    <>
      <Paper>
        <Grid container>
          <Grid item lg={2} sm={4} xs={6} md={3} sx={{ padding: '5px' }}>
            <Selected
              label="Intervention"
              data={[
                { title: 'All', value: 'all' },
                ...interventions.map((x) => {
                  return {
                    title: x.title,
                    value: x.id,
                  };
                }),
              ]}
              value={intervention}
              setValue={setIntervention}
              size="small"
            />
          </Grid>
          <Grid item lg={2} sm={4} xs={6} md={3} sx={{ padding: '5px' }}>
            <Input
              type="date"
              onChange={(e) =>
                setDates({
                  ...dates,
                  debut: e.target.value,
                })
              }
              placeholder="Date"
            />
          </Grid>
          <Grid item lg={2} sm={4} xs={6} md={3} sx={{ padding: '5px' }}>
            <Input
              onChange={(e) =>
                setDates({
                  ...dates,
                  fin: e.target.value,
                })
              }
              type="date"
              placeholder="Date"
            />
          </Grid>
          <Grid
            item
            lg={1}
            sm={2}
            xs={6}
            md={3}
            sx={{ padding: '5px', display: 'flex', alignItems: 'center' }}
          >
            <Button
              disabled={load}
              fullWidth
              color="primary"
              variant="contained"
              onClick={() => searchData()}
            >
              {load ? (
                <CircularProgress size={12} />
              ) : (
                <Search fontSize="small" />
              )}
            </Button>
          </Grid>
          <Grid
            item
            lg={1}
            sm={2}
            xs={6}
            md={3}
            sx={{ padding: '5px', display: 'flex', alignItems: 'center' }}
          >
            <ExcelButton
              data={data?.donner}
              title="Export report"
              fileName={returnFileName()}
            />
          </Grid>
        </Grid>
      </Paper>
      {data && (
        <table className="client-table">
          <thead>
            <tr>
              <td>#</td>
              {data.questions.map((question) => {
                return (
                  <Typography
                    component={'th'}
                    key={question.id}
                    noWrap
                    sx={{ maxWidth: '20rem' }}
                  >
                    {question.title}
                  </Typography>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {data.donner.map((action, key) => {
              return (
                <tr key={key}>
                  <td>{key + 1}</td>
                  {data.questions.map((question) => {
                    return <td key={question.id}>{action[question.title]}</td>;
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}

export default ReportIntervention;
