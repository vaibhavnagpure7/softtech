import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import App from "./App";

// const theme = createTheme({
//   palette: {
//     primary: { main: "#1976d2" },
//     secondary: { main: "#0d47a1" },
//   },
// });

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    {/* <ThemeProvider theme={theme}> */}
      <CssBaseline />
      <App />
    {/* </ThemeProvider> */}
  </BrowserRouter>
);