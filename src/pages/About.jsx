import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function About() {
  return (
    <Box sx={{ p: 6, textAlign: "center" }}>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
        <Typography variant="h3" gutterBottom>
          About Us
        </Typography>
        <Typography variant="body1" maxWidth="700px" margin="auto">
          We are a modern software startup focused on solving real-world
          business problems using scalable and secure technologies.
        </Typography>
      </motion.div>
    </Box>
  );
}