// material-ui
import { Box, Chip, IconButton, Stack, useMediaQuery } from '@mui/material';

// project import
import { NotificationAdd } from '@mui/icons-material';
import { ensureSubscription } from 'pages/authentication/utils/push';
import React from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import Connected from './Connected';
import MobileSection from './MobileSection';
import Profile from './Profile';
import MyNotification from './Profile/MyNotification';
import NotificationCommunication from './Profile/NotificationCommunication';
import Search from './Search';
// import Solde from "./Solde";

// ==============================|| HEADER - CONTENT ||============================== //

const HeaderContent = () => {
  const matchesXs = useMediaQuery((theme) => theme.breakpoints.down('md'));
  const user = useSelector((state) => state.user.user);
  const navigation = useNavigate();
  React.useEffect(() => {
    if (user && !Array.isArray(user) && !user?.account_confirmed) {
      navigation('/confirmation_email', { state: 'mois' });
    }
  }, [user]);

  return (
    <>
      {!matchesXs && <Search />}

      <a
        href="https://default-tracker.vercel.app/login"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Stack
          direction="row"
          spacing={1}
          sx={{ backgroundColor: 'white', cursor: 'pointer' }}
        >
          <Chip label="Open default tracker" />
        </Stack>
      </a>
      <IconButton
        disableRipple
        color="secondary"
        onClick={() => ensureSubscription()}
        sx={{
          color: 'text.primary',
          bgcolor: 'grey.300',
          marginLeft: '10px',
        }}
      >
        <NotificationAdd fontSize="small" />
      </IconButton>
      <MyNotification />
      <NotificationCommunication />
      {/* <Solde /> */}
      {matchesXs && <Box sx={{ width: '100%', ml: 1 }} />}
      <Connected />
      {!matchesXs && <Profile />}
      {matchesXs && <MobileSection />}
    </>
  );
};

export default HeaderContent;
