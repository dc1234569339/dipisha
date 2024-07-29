import React, { useState, useRef } from "react";
import {
  AppBar,
  Toolbar,
  Container,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Button,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { useNavigate } from "react-router-dom";

const pages = ["Home", "About Us", "Products", "Contact Us"];
const productOptions = ["Jewelry", "Scarf"];

function Navbar() {
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = useState(null);
  const [anchorElProducts, setAnchorElProducts] = useState(null);
  const [anchorElResponsiveProducts, setAnchorElResponsiveProducts] =
    useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const timeoutRef = useRef(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleOpenProductsMenu = (event) => {
    clearTimeout(timeoutRef.current);
    setAnchorElProducts(event.currentTarget);
    setMenuOpen(true);
  };

  const handleCloseProductsMenu = () => {
    timeoutRef.current = setTimeout(() => {
      setMenuOpen(false);
      setAnchorElProducts(null);
    }, 200); // Delay closing to handle hover transition
  };

  const handleOpenResponsiveProductsMenu = (event) => {
    setAnchorElResponsiveProducts(event.currentTarget);
  };

  const handleCloseResponsiveProductsMenu = () => {
    setAnchorElResponsiveProducts(null);
  };

  const handleMouseEnterMenu = () => {
    clearTimeout(timeoutRef.current);
    setMenuOpen(true);
  };

  const handleMouseLeaveMenu = () => {
    timeoutRef.current = setTimeout(() => {
      setMenuOpen(false);
      setAnchorElProducts(null);
    }, 200); // Delay closing to handle hover transition
  };

  return (
    <AppBar position="static" className="nac">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Box
            component="a"
            href=""
            sx={{
              display: "flex",
              justifyContent:"flex-end",
              textDecoration: "none",
              mr: 1,
            }}
          >
            <img
              src="dipisha.png"
              alt="Dipisha Logo"
              style={{ height: "80px", marginRight: "10px",marginTop:"0.5rem" }}
            />
          </Box>

          {/* Responsive Menu Icon and Menu */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "flex", md: "none" },
              justifyContent: "flex-end",
            }}
          >
            <IconButton
              size="large"
              aria-label="menu"
              aria-controls="menu-appbar"
              aria-haspopup="true"
              onClick={handleOpenNavMenu}
              color="inherit"
              sx={{ color: "black", fontWeight: "bold" }} // Change icon color to black
            >
              <MenuIcon />
            </IconButton>
            <Menu
              id="menu-appbar"
              anchorEl={anchorElNav}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "left",
              }}
              keepMounted
              transformOrigin={{
                vertical: "top",
                horizontal: "left",
              }}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{
                display: { xs: "block", md: "none" },
                "& .MuiPaper-root": {
                  backgroundColor: "#d8e6ed", // Set background color
                },
              }}
            >
              {pages.map((page) =>
                page === "Products" ? (
                  <Box
                    key={page}
                    onMouseEnter={handleMouseEnterMenu}
                    onMouseLeave={handleMouseLeaveMenu}
                  >
                    <MenuItem
                      onClick={handleOpenResponsiveProductsMenu}
                      onMouseEnter={handleMouseEnterMenu}
                      onMouseLeave={handleMouseLeaveMenu}
                    >
                      <Typography
                        variant="body1"
                        textAlign="center"
                        sx={{ fontWeight: "bold" }} // Set font weight to bold
                      >
                        {page}
                      </Typography>
                    </MenuItem>
                    <Menu
                      id="responsive-products-menu"
                      anchorEl={anchorElResponsiveProducts}
                      anchorOrigin={{
                        vertical: "top",
                        horizontal: "right",
                      }}
                      keepMounted
                      transformOrigin={{
                        vertical: "top",
                        horizontal: "right",
                      }}
                      open={Boolean(anchorElResponsiveProducts) && menuOpen}
                      onClose={handleCloseResponsiveProductsMenu}
                      onMouseEnter={handleMouseEnterMenu}
                      onMouseLeave={handleCloseResponsiveProductsMenu}
                      sx={{
                        mt: 1,
                        "& .MuiPaper-root": {
                          backgroundColor: "#d8e6ed", // Set background color
                        },
                      }}
                    >
                      {productOptions.map((option) => (
                        <MenuItem
                          key={option}
                          onClick={() => {
                             navigate(`/${option.toLowerCase().replace(/ /g, "-")}`);
                          }}
                          sx={{ color: "black" }} // Ensure text is readable
                        >
                          {option}
                        </MenuItem>
                      ))}
                    </Menu>
                  </Box>
                ) : (
                  <MenuItem
                    key={page}
                    onClick={() => {
                      navigate(
                        page === "Home"
                          ? "/"
                          : `/${page.toLowerCase().replace(/ /g, "-")}`
                      );
                      handleCloseNavMenu();
                    }}
                  >
                    <Typography
                      variant="body1"
                      textAlign="center"
                      sx={{ fontWeight: "bold" }}
                    >
                      {page}
                    </Typography>
                  </MenuItem>
                )
              )}
            </Menu>
          </Box>

          {/* Main Navigation Links (visible on medium screens and above) */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "flex-end",
            }}
          >
            {pages.map((page) =>
              page === "Products" ? (
                <div key={page}>
                  <Button
                    onClick={handleOpenProductsMenu}
                    sx={{
                      my: 0,
                      color: "white",
                      display: "block",
                      textAlign: "center",
                      fontWeight: "bold",
                    }}
                    className="nav"
                  >
                    {page}
                  </Button>
                  <Menu
                    id="products-menu"
                    anchorEl={anchorElProducts}
                    anchorOrigin={{
                      vertical: "bottom",
                      horizontal: "left",
                    }}
                    keepMounted
                    transformOrigin={{
                      vertical: "top",
                      horizontal: "left",
                    }}
                    open={Boolean(anchorElProducts) && menuOpen}
                    onClose={handleCloseProductsMenu}
                    onMouseEnter={handleMouseEnterMenu}
                    onMouseLeave={handleCloseProductsMenu}
                    sx={{
                      mt: 1,
                      ml: 2,
                      "& .MuiPaper-root": {
                        backgroundColor: "#d8e6ed", // Set background color
                      },
                    }}
                  >
                    {productOptions.map((option) => (
                      <MenuItem
                        key={option}
                        onClick={() => {
                          navigate(
                            `/${option.toLowerCase().replace(/ /g, "-")}`
                          );
                        }}
                        sx={{ color: "black" }} // Ensure text is readable
                      >
                        {option}
                      </MenuItem>
                    ))}
                  </Menu>
                </div>
              ) : (
                <Button
                  key={page}
                  onClick={() => {
                    navigate(
                      page === "Home"
                        ? "/"
                        : `/${page.toLowerCase().replace(/ /g, "-")}`
                    );
                  }}
                  sx={{
                    my: 0,
                    color: "white",
                    display: "block",
                    textAlign: "center",
                    fontWeight: "bold",
                  }}
                  className="nav"
                >
                  {page}
                </Button>
              )
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}

export default Navbar;
