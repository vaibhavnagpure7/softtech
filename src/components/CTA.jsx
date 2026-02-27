import { Box, Typography, Button } from "@mui/material";

export default function CTA() {
  return (
    <Box sx={{ p: 6, bgcolor: "primary.main", color: "white", textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Ready to Digitize Your Business?
      </Typography>
      <Button variant="contained" color="secondary" size="large">
        Contact Us Today
      </Button>
    </Box>
  );
}