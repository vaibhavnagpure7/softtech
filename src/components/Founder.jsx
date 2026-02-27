import { Box, Typography, Grid, Avatar, Button, Stack } from "@mui/material";
import { motion } from "framer-motion";

export default function Founder() {
  return (
    <Box sx={{ p: 8, bgcolor:"background.paper" }}>
      <Grid container spacing={6} alignItems="center">
        
        {/* Founder Image */}
        <Grid item xs={12} md={5}>
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            style={{ textAlign: "center" }}
          >
            <Avatar
              src="https://source.unsplash.com/300x300/?professional,developer"
              alt="Founder"
              sx={{
                width: 150,
                height: 150,
                margin: "auto",
                boxShadow: 5,
              }}
            />
          </motion.div>
        </Grid>

        {/* Founder Content */}
        <Grid item xs={12} md={7}>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Typography variant="h4" gutterBottom>
              Meet The Founder
            </Typography>

            <Typography variant="h6" color="primary" gutterBottom>
              Vaibhav Nagpure
            </Typography>

            <Typography variant="body1" color="text.secondary" paragraph>
              I founded DigitCore Technologies with a mission to transform
              traditional manual business operations into smart digital systems.
              With strong expertise in React, Node.js, Cloud Infrastructure,
              and scalable architecture, I help businesses build secure,
              high-performance software solutions.
            </Typography>

            <Typography variant="body1" color="text.secondary" paragraph>
              My vision is to empower small and medium businesses to compete
              with enterprise-level systems using affordable and custom-built
              technology.
            </Typography>

            <Stack direction="row" spacing={2} mt={3}>
              <Button variant="contained">
                Connect on LinkedIn
              </Button>
              <Button variant="outlined">
                View Portfolio
              </Button>
            </Stack>
          </motion.div>
        </Grid>

      </Grid>
    </Box>
  );
}