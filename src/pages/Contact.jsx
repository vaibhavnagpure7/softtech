import { Box, Typography, TextField, Button, Stack } from "@mui/material";

export default function Contact() {
  return (
    <Box sx={{ p: 6, textAlign: "center" }}>
      <Typography variant="h3" gutterBottom>
        Contact Us
      </Typography>

      <Stack spacing={3} maxWidth="500px" margin="auto" mt={4}>
        <TextField label="Your Name" fullWidth />
        <TextField label="Your Email" fullWidth />
        <TextField label="Message" multiline rows={4} fullWidth />
        <Button variant="contained" size="large">
          Send Message
        </Button>
      </Stack>
    </Box>
  );
}