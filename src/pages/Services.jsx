import { Box, Typography } from "@mui/material";

export default function Services() {
  return (
    <Box sx={{ p: 6, textAlign: "center" }}>
      <Typography variant="h3" gutterBottom>
        Our Services
      </Typography>
      <Typography>
        We provide ERP, CRM, Automation, and Cloud solutions tailored for industries.
      </Typography>
    </Box>
  );
}