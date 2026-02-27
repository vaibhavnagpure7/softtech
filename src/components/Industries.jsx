import { Box, Typography, Chip, Stack } from "@mui/material";

export default function Industries() {
  const industries = ["Manufacturing", "Healthcare", "Retail", "Education"];

  return (
    <Box sx={{ p: 6, bgcolor: "#fafafa", textAlign: "center" }}>
      <Typography variant="h4" gutterBottom>
        Industries We Serve
      </Typography>

      <Stack direction="row" spacing={2} justifyContent="center" mt={3}>
        {industries.map((industry, index) => (
          <Chip key={index} label={industry} color="primary" />
        ))}
      </Stack>
    </Box>
  );
}