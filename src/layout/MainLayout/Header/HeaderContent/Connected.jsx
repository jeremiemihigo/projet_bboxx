import { useRef, useState } from 'react';
// material-ui
import {
  Avatar,
  Badge,
  Box,
  ClickAwayListener,
  Divider,
  IconButton,
  List,
  Paper,
  Popper,
  Stack,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import React from 'react';

// project import
import Transitions from 'components/@extended/Transitions';
import MainCard from 'components/MainCard';

// assets
import { CloseOutlined } from '@ant-design/icons';
import { People } from '@mui/icons-material';
import { styled } from '@mui/material/styles';
import { CreateContexteGlobal } from 'GlobalContext';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { lien_profile } from 'static/Lien';

// sx styles
const avatarSX = {
  width: 36,
  height: 36,
  fontSize: '1rem',
};

const actionSX = {
  mt: '6px',
  ml: 1,
  top: 'auto',
  right: 'auto',
  alignSelf: 'flex-start',

  transform: 'none',
};

// ==============================|| HEADER CONTENT - NOTIFICATION ||============================== //
const StyledBadge = styled(Badge)(({ theme, isOnline }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: isOnline ? '#44b700' : '#ff0000',
    color: isOnline ? '#44b700' : '#ff0000',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: 'ripple 1.2s infinite ease-in-out',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

const Connected = () => {
  const theme = useTheme();
  const matchesXs = useMediaQuery(theme.breakpoints.down('md'));

  const anchorRef = useRef(null);
  const [open, setOpen] = useState(false);
  const handleToggle = () => {
    setOpen((prevOpen) => !prevOpen);
  };

  const handleClose = (event) => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpen(false);
  };

  const iconBackColorOpen = 'grey.300';
  const iconBackColor = 'grey.100';
  const user = useSelector((state) => state.user?.user);
  const { user_connect } = React.useContext(CreateContexteGlobal);

  return (
    <Box sx={{ flexShrink: 0, ml: 0.75 }}>
      <IconButton
        disableRipple
        color="secondary"
        sx={{
          color: 'text.primary',
          bgcolor: open ? iconBackColorOpen : iconBackColor,
        }}
        aria-label="open profile"
        ref={anchorRef}
        aria-controls={open ? 'profile-grow' : undefined}
        aria-haspopup="true"
        onClick={handleToggle}
      >
        <Badge badgeContent={user_connect.length - 1} color="primary">
          <People />
        </Badge>
      </IconButton>
      <Popper
        placement={matchesXs ? 'bottom' : 'bottom-end'}
        open={open}
        anchorEl={anchorRef.current}
        role={undefined}
        transition
        disablePortal
        popperOptions={{
          modifiers: [
            {
              name: 'offset',
              options: {
                offset: [matchesXs ? -5 : 0, 9],
              },
            },
          ],
        }}
      >
        {({ TransitionProps }) => (
          <Transitions type="fade" in={open} {...TransitionProps}>
            <Paper
              sx={{
                boxShadow: theme.customShadows.z1,
                width: '100%',
                minWidth: 285,
                maxWidth: 420,
                [theme.breakpoints.down('md')]: {
                  maxWidth: 285,
                },
              }}
            >
              <ClickAwayListener onClickAway={handleClose}>
                <MainCard
                  title=""
                  elevation={0}
                  border={false}
                  content={false}
                  secondary={
                    <IconButton size="small" onClick={handleToggle}>
                      <CloseOutlined />
                    </IconButton>
                  }
                >
                  <Typography
                    sx={{
                      textAlign: 'center',
                      marginTop: '10px',
                      marginBottom: '0px',
                      padding: 0,
                    }}
                  >
                    Online users{' '}
                    {`(${user_connect.filter((x) => x.isOnline).length})`}
                  </Typography>
                  <List
                    component="nav"
                    sx={{
                      p: 1,
                      maxHeight: '90vh',
                      overflow: 'auto',
                      '& .MuiListItemButton-root': {
                        py: 0.5,
                        '& .MuiAvatar-root': avatarSX,
                        '& .MuiListItemSecondaryAction-root': {
                          ...actionSX,
                          position: 'relative',
                        },
                      },
                    }}
                  >
                    {user_connect
                      .sort((a, b) => b.isOnline - a.isOnline)
                      .map((index, key) => {
                        return (
                          <div
                            key={key}
                            style={{
                              display: 'flex',
                              borderRadius: '10px',
                              marginBottom: '5px',
                              alignItems: 'center',
                              background: '#dedede',
                              padding: '5px',
                            }}
                          >
                            <Stack direction="row" spacing={2}>
                              <StyledBadge
                                overlap="circular"
                                isOnline={index.isOnline}
                                anchorOrigin={{
                                  vertical: 'bottom',
                                  horizontal: 'right',
                                }}
                                variant="dot"
                              >
                                <Avatar
                                  alt="Remy Sharp"
                                  src={lien_profile + '/' + index.image_profile}
                                />
                              </StyledBadge>
                            </Stack>

                            <div
                              style={{
                                width: '90%',
                                padding: 0,
                                marginLeft: '10px',
                              }}
                            >
                              <p
                                style={{
                                  padding: 0,
                                  margin: 0,
                                  fontSize: '12px',
                                  fontWeight: 'bolder',
                                }}
                              >
                                {index.codeAgent === user?.codeAgent
                                  ? 'Vous'
                                  : index?.nom}
                              </p>
                              <p
                                style={{
                                  padding: 0,
                                  margin: 0,
                                  fontSize: '10px',
                                }}
                              >
                                <span
                                  style={{
                                    fontWeight: 'bolder',
                                  }}
                                >
                                  {moment(index?.connectedAt).fromNow()}
                                </span>
                              </p>
                            </div>
                          </div>
                        );
                      })}

                    <Divider />
                  </List>
                </MainCard>
              </ClickAwayListener>
            </Paper>
          </Transitions>
        )}
      </Popper>
    </Box>
  );
};

export default Connected;
