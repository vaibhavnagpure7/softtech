import { Box, Typography } from "@mui/material";

export default function Footer() {
  return (
    <Box sx={{ bgcolor: "primary.main", color: "white", p: 3, mt: 6, textAlign: "center" }}>
      <Typography>
        © {new Date().getFullYear()} DigitCore Technologies. All rights reserved.
      </Typography>
    </Box>
  );
}