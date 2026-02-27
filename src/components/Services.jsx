import { Box, Typography, Grid, Card, CardContent } from "@mui/material";
import { motion } from "framer-motion";

const services = [
  { title: "Custom Web Applications", desc: "Scalable web apps tailored to your business." },
  { title: "Business Automation", desc: "Automate manual processes and save time." },
  { title: "Cloud & DevOps", desc: "Deploy and scale on AWS cloud infrastructure." },
];

export default function ServicesSection() {
  return (
    <Box sx={{ p: 6 }}>
      <Typography variant="h4" textAlign="center" gutterBottom>
        Our Services
      </Typography>

      <Grid container spacing={4} mt={2}>
        {services.map((service, index) => (
          <Grid item xs={12} md={4} key={index}>
            <motion.div whileHover={{ scale: 1.05 }}>
              <Card elevation={4}>
                <CardContent>
                  <Typography variant="h6">{service.title}</Typography>
                  <Typography color="text.secondary">
                    {service.desc}
                  </Typography>
                </CardContent>
              </Card>
            </motion.div>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}