import React from "react";
import { Box, Typography } from "@mui/material";
import { styled } from "@mui/system";

const SlantedDivider = styled("div")({
  position: "absolute",
  bottom: "0",
  left: "-50px",
  width: "150px",
  height: "150px",
  background: "linear-gradient(135deg, #d8e6ed 50%, #a0c1d1 50%)",
  zIndex: "-1",
  transform: "rotate(-45deg)",
});

function HomePageInfo() {
  return (
    <Box sx={{ width: "100%" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          width: "100%",
          position: "relative", // Ensure relative positioning for absolute elements
          overflow: "hidden", // Hide overflow to contain slant lines
        }}
      >
        <Box
          sx={{
            backgroundColor: "#d8e6ed",
            color: "#000",
            p: 4,
            flex: 1,
            boxSizing: "border-box",
            textAlign: "center",
            position: "relative", // Ensure relative positioning for absolute elements
            overflow: "hidden", // Hide overflow to contain slant lines
          }}
        >
          <Typography
            variant="h6"
            gutterBottom
            sx={{ fontWeight: "bold", letterSpacing: "0.1em" }}
          >
            Welcome to
          </Typography>
          <Typography variant="h3" sx={{ fontWeight: "bold", lineHeight: 1.2 }}>
            Dipisha Fashline Enterprises LLp
          </Typography>
        </Box>
        <Box
          sx={{
            backgroundColor: "#a0c1d1", // Complementary color to the theme
            color: "#000",
            p: 4,
            flex: 1,
            boxSizing: "border-box",
            textAlign: "left",
          }}
        >
          <Typography
            variant="body1"
            sx={{ fontWeight: "bold", letterSpacing: "0.05em" }}
          >
            We aim to be the leading provider in our industry, known for our
            commitment to quality and innovation. Our vision is to create
            sustainable value for our customers, employees, and communities. We
            bring together a community of people who love to travel. We offer a
            free platform where you can map out your upcoming travels and
            organize them into a travel plan, create your own travel blog,
            discuss experiences, and much more!
          </Typography>
        </Box>
        {/* Slanted divider */}
        <SlantedDivider />
      </Box>
    </Box>
  );
}

export default HomePageInfo;
