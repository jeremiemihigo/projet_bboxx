import AccessTimeIcon from "@mui/icons-material/AccessTime";
import HistoryIcon from "@mui/icons-material/History";
import PersonIcon from "@mui/icons-material/Person";
import { Box, Button, Divider, Menu, Stack, Typography } from "@mui/material";
import moment from "moment";
import * as React from "react";

export default function Historique({ data }) {
  const [anchorEl, setAnchorEl] = React.useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => setAnchorEl(event.currentTarget);
  const handleClose = () => setAnchorEl(null);

  return (
    <>
      <Button
        variant="contained"
        startIcon={<HistoryIcon />}
        onClick={handleClick}
      >
        History
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
            minWidth: 320,
            maxHeight: 400,
          },
        }}
      >
        {data?.length === 0 && (
          <Typography sx={{ p: 2 }} color="text.secondary">
            Aucun historique
          </Typography>
        )}

        {data.map((item, key) => (
          <Box
            key={key}
            sx={{
              p: 2,
              mb: 1,
              borderRadius: 2,
              bgcolor: "grey.50",
              "&:hover": {
                bgcolor: "grey.100",
              },
            }}
          >
            <Stack spacing={0.5}>
              {item.ancien && (
                <Typography variant="body2">
                  <strong>Ancien :</strong> {item.ancien}
                </Typography>
              )}

              {item.nouveau && (
                <Typography variant="body2">
                  <strong>Nouveau :</strong> {item.nouveau}
                </Typography>
              )}

              <Divider sx={{ my: 1 }} />

              <Stack direction="row" spacing={1} alignItems="center">
                <AccessTimeIcon fontSize="inherit" />
                <Typography variant="caption" color="text.secondary">
                  {moment(item.time).format("DD/MM/YYYY HH:mm")}
                </Typography>
              </Stack>

              <Stack direction="row" spacing={1} alignItems="center">
                <PersonIcon fontSize="inherit" />
                <Typography variant="caption" color="text.secondary">
                  {item.do_by}
                </Typography>
              </Stack>
            </Stack>
          </Box>
        ))}
      </Menu>
    </>
  );
}
