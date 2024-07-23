import React from "react";
import {
  Container,
  Typography,
  Box,
  Link as MuiLink,
  Grid,
} from "@mui/material";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import { Link } from "react-router-dom";

function Footer() {
  return (
    <Box
      sx={{
        width: "100%",
        py: 2, // Decreased padding-y to 4
        backgroundColor: "#d8e6ed",
        textAlign: "left", // Aligning content to the left
        display: "flex",
        flexDirection: "column",
        minHeight: "7vh", // Ensures the footer extends to the bottom of the viewport
      }}
    >
      <Container
        maxWidth="lg"
        sx={{
          display: "flex",
          flexDirection: "column",
          flexGrow: 1,
        }}
      >
        <Grid container spacing={4} style={{ flexGrow: 1 }}>
          {/* Left column for navigation links */}
          <Grid item xs={12} sm={6} md={6}>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              <MuiLink
                component={Link}
                to="/"
                color="inherit"
                underline="hover"
              >
                Home
              </MuiLink>
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              <MuiLink
                component={Link}
                to="/about"
                color="inherit"
                underline="hover"
              >
                About Us
              </MuiLink>
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              <MuiLink
                component={Link}
                to="/products"
                color="inherit"
                underline="hover"
              >
                Our Products
              </MuiLink>
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              <MuiLink
                component={Link}
                to="/blog"
                color="inherit"
                underline="hover"
              >
                Blog
              </MuiLink>
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              <MuiLink
                component={Link}
                to="/why-us"
                color="inherit"
                underline="hover"
              >
                Why Us
              </MuiLink>
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              <MuiLink
                component={Link}
                to="/contact"
                color="inherit"
                underline="hover"
              >
                Contact Us
              </MuiLink>
            </Typography>
          </Grid>

          {/* Right column for additional information */}
          <Grid item xs={12} sm={6} md={6}>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              Contact Us: <PhoneIcon /> (123) 456-7890
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              Email Us: <EmailIcon /> info@example.com
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              🔒{" "}
              <MuiLink
                component={Link}
                to="/privacy-policy"
                color="inherit"
                underline="hover"
              >
                Privacy Policy
              </MuiLink>
            </Typography>
            <Typography variant="body1" sx={{ mb: 1, fontWeight: "bold" }}>
              📜{" "}
              <MuiLink
                component={Link}
                to="/terms-of-service"
                color="inherit"
                underline="hover"
              >
                Terms of Service
              </MuiLink>
            </Typography>
          </Grid>
        </Grid>

        <Typography variant="body2" sx={{ mt: 2, fontWeight: "bold" }}>
          © {new Date().getFullYear()} Your Company Name. All rights reserved.
        </Typography>
      </Container>
    </Box>
  );
}

export default Footer;
