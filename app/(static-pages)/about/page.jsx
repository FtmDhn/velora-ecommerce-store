"use client"
import React, { useContext } from "react"
import Image from "next/image"
import Link from "next/link"
import { ThemeContext } from "../context/ThemeContext"
import {
  Box,
  Container,
  Typography,
  Button,
  Stack,
} from "@mui/material"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined"
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined"

export default function About() {

  const { mode } = useContext(ThemeContext)

  const green = mode ? "#273F34" : "#C9D3A8"
  const background = mode ? "#F7F5EF" : "#202D26"
  const surface = mode ? "#FFFFFF" : "#26382E"
  const text = mode ? "#273F34" : "#F7F5EF"
  const muted = mode ? "#667A6B" : "#B8C5B8"
  const border = mode ? "#E3E6DC" : "#405348"
  const soft = mode ? "#EDEFE6" : "#304438"
  const gold = "#B69A57"

  const values = [
    {
      icon: <SpaOutlinedIcon />,
      title: "Thoughtful Selection",
      description:
        "Discover a diverse collection of products for every part of your lifestyle, from everyday essentials to something special.",
    },
    {
      icon: <FavoriteBorderIcon />,
      title: "Designed Around You",
      description:
        "We believe shopping should be simple, enjoyable, and intuitive, with every little detail designed around your experience.",
    },
    {
      icon: <AutoAwesomeOutlinedIcon />,
      title: "Everyday Inspiration",
      description:
        "Life is made of little moments. Find inspiration in everyday essentials and discover something special in the ordinary.",
    },
  ]

  return (
    <Box
      component="main"
      sx={{
        bgcolor: background,
        color: text,
        transition: "all 0.3s ease",
      }}
    >


      <Box
        component="section"
        sx={{
          position: "relative",
          overflow: "hidden",
          py: { xs: 7, md: 12 },
        }}
      >
        <Container maxWidth="xl">

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                lg: "1fr 1fr",
              },
              alignItems: "center",
              gap: { xs: 5, md: 8 },
            }}
          >


            <Box>

              <Typography
                sx={{
                  color: gold,
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 4,
                  mb: 3,
                }}
              >
                OUR STORY
              </Typography>

              <Typography
                component="h1"
                sx={{
                  fontFamily: "Georgia, serif",
                  fontSize: {
                    xs: 42,
                    sm: 54,
                    md: 68,
                  },
                  fontWeight: 500,
                  lineHeight: 1.15,
                  color: text,
                }}
              >
                More Than Just

                <Box
                  component="span"
                  sx={{
                    display: "block",
                    color: mode
                      ? "#89996F"
                      : "#C9D3A8",
                    fontStyle: "italic",
                  }}
                >
                  Shopping.
                </Box>

              </Typography>

              <Typography
                sx={{
                  mt: 3,
                  maxWidth: 490,
                  color: muted,
                  fontSize: { xs: 14, md: 16 },
                  lineHeight: 2,
                }}
              >
                At VELORA, we believe that the little
                things make life more beautiful.
                Discover a thoughtful collection of
                everyday essentials, timeless pieces,
                and products that complement your
                lifestyle.
              </Typography>

              <Button
                component={Link}
                href="/shop"
                endIcon={<ArrowForwardIcon />}
                sx={{
                  mt: 4,
                  bgcolor: green,
                  color: mode
                    ? "#FFFFFF"
                    : "#273F34",
                  px: 3.5,
                  py: 1.6,
                  borderRadius: "30px",
                  textTransform: "none",
                  fontSize: 14,
                  fontWeight: 500,
                  transition: "all 0.3s ease",

                  "&:hover": {
                    bgcolor: mode
                      ? "#405C4B"
                      : "#DCE4C4",
                    transform: "translateY(-2px)",
                  },
                }}
              >
                Explore Collection
              </Button>

            </Box>


            <Box
              sx={{
                position: "relative",
                height: {
                  xs: 300,
                  sm: 380,
                  md: 460,
                },
                bgcolor: soft,
                borderRadius: "24px",
                overflow: "hidden",
                border: `1px solid ${border}`,
              }}
            >
              <Image
                src="/about-velora.jpg"
                alt="VELORA lifestyle collection"
                fill
                priority
                sizes="(max-width: 1200px) 100vw, 50vw"
                style={{
                  objectFit: "cover",
                  objectPosition: "center",
                }}
              />
            </Box>

          </Box>

        </Container>
      </Box>

      <Box
        component="section"
        sx={{
          bgcolor: mode ? "#EDEFE6" : "#26382E",
          borderTop: `1px solid ${border}`,
          borderBottom: `1px solid ${border}`,
          py: { xs: 7, md: 10 },
        }}
      >
        <Container maxWidth="md">

          <Box sx={{ textAlign: "center" }}>

            <Typography
              sx={{
                color: gold,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 4,
                mb: 2,
              }}
            >
              HOW IT STARTED
            </Typography>

            <Typography
              component="h2"
              sx={{
                fontFamily: "Georgia, serif",
                fontSize: { xs: 30, md: 44 },
                fontWeight: 500,
                color: green,
                lineHeight: 1.3,
              }}
            >
              Inspired by Everyday Living.
            </Typography>

            <Typography
              sx={{
                mt: 3,
                color: muted,
                fontSize: { xs: 14, md: 15 },
                lineHeight: 2.1,
              }}
            >
              VELORA was created with one simple idea:
              shopping should feel effortless, enjoyable,
              and inspiring. We wanted to create a space
              where people can discover products that
              fit their needs, express their personality,
              and bring a little more beauty into their
              everyday lives.
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: muted,
                fontSize: { xs: 14, md: 15 },
                lineHeight: 2.1,
              }}
            >
              From beauty and fashion to home essentials
              and technology, VELORA brings different
              worlds together in one thoughtfully designed
              shopping experience.
            </Typography>

          </Box>

        </Container>
      </Box>

      <Box
        component="section"
        sx={{
          py: { xs: 7, md: 11 },
        }}
      >
        <Container maxWidth="xl">

          <Box
            sx={{
              textAlign: "center",
              mb: 6,
            }}
          >

            <Typography
              sx={{
                color: gold,
                fontSize: 11,
                fontWeight: 600,
                letterSpacing: 4,
                mb: 2,
              }}
            >
              WHAT WE BELIEVE
            </Typography>

            <Typography
              component="h2"
              sx={{
                fontFamily: "Georgia, serif",
                fontSize: { xs: 32, md: 44 },
                fontWeight: 500,
                color: green,
              }}
            >
              The Heart of VELORA
            </Typography>

            <Typography
              sx={{
                mt: 2,
                color: muted,
                fontSize: 14,
              }}
            >
              Little details make all the difference.
            </Typography>

          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "1fr",
                md: "repeat(3, minmax(0, 1fr))",
              },
              gap: 3,
            }}
          >

            {values.map((item) => (

              <Box
                key={item.title}
                sx={{
                  bgcolor: surface,
                  border: `1px solid ${border}`,
                  borderRadius: "20px",
                  textAlign: "center",
                  p: { xs: 3.5, md: 5 },
                  transition: "all 0.3s ease",

                  "&:hover": {
                    transform: "translateY(-6px)",
                    borderColor: mode
                      ? "#A4B39D"
                      : "#647B69",

                    boxShadow: mode
                      ? "0 12px 30px rgba(39,63,52,0.08)"
                      : "0 12px 30px rgba(0,0,0,0.2)",
                  },
                }}
              >

                <Box
                  sx={{
                    width: 70,
                    height: 70,
                    mx: "auto",
                    mb: 3,
                    bgcolor: soft,
                    color: green,
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",

                    "& .MuiSvgIcon-root": {
                      fontSize: 32,
                    },
                  }}
                >
                  {item.icon}
                </Box>

                <Typography
                  component="h3"
                  sx={{
                    fontFamily: "Georgia, serif",
                    fontSize: 23,
                    fontWeight: 500,
                    color: text,
                    mb: 2,
                  }}
                >
                  {item.title}
                </Typography>

                <Typography
                  sx={{
                    color: muted,
                    fontSize: 14,
                    lineHeight: 1.9,
                  }}
                >
                  {item.description}
                </Typography>

              </Box>

            ))}

          </Box>

        </Container>
      </Box>

      <Box
        component="section"
        sx={{
          pb: { xs: 7, md: 11 },
        }}
      >
        <Container maxWidth="xl">

          <Box
            sx={{
              position: "relative",
              overflow: "hidden",
              bgcolor: mode
                ? "#273F34"
                : "#304438",
              borderRadius: "24px",
              textAlign: "center",
              border: mode
                ? "none"
                : "1px solid #405348",
              py: { xs: 6, md: 10 },
              px: 3,
            }}
          >

            <Box
              sx={{
                position: "absolute",
                width: 300,
                height: 300,
                top: -150,
                right: -80,
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />

            <Box
              sx={{
                position: "absolute",
                width: 350,
                height: 350,
                bottom: -180,
                left: -100,
                border: "1px solid rgba(255,255,255,0.1)",
                borderRadius: "50%",
                pointerEvents: "none",
              }}
            />

            <Box
              sx={{
                position: "relative",
                zIndex: 1,
              }}
            >

              <Typography
                sx={{
                  color: "#C9D3A8",
                  fontSize: 11,
                  fontWeight: 600,
                  letterSpacing: 4,
                  mb: 2.5,
                }}
              >
                DISCOVER MORE
              </Typography>

              <Typography
                component="h2"
                sx={{
                  color: "#F7F5EF",
                  fontFamily: "Georgia, serif",
                  fontSize: { xs: 34, md: 54 },
                  fontWeight: 500,
                  lineHeight: 1.2,
                }}
              >
                Elevate Your Everyday.
              </Typography>

              <Typography
                sx={{
                  color: "#C4D0C3",
                  mt: 3,
                  fontSize: 14,
                  lineHeight: 1.9,
                  maxWidth: 480,
                  mx: "auto",
                }}
              >
                Discover products that complement
                your lifestyle. Find your next
                favorite and make every day a
                little more special.
              </Typography>

              <Stack
                direction={{
                  xs: "column",
                  sm: "row",
                }}
                spacing={2}
                sx={{
                  alignItems: "center",
                  justifyContent: "center",
                  mt: 4,
                }}
              >

                <Button
                  component={Link}
                  href="/shop"
                  endIcon={<ArrowForwardIcon />}
                  sx={{
                    bgcolor: "#F7F5EF",
                    color: "#273F34",
                    borderRadius: "30px",
                    px: 3.5,
                    py: 1.5,
                    textTransform: "none",
                    fontWeight: 600,
                    fontSize: 14,
                    transition: "all 0.3s ease",

                    "&:hover": {
                      bgcolor: "#C9D3A8",
                      transform: "translateY(-2px)",
                    },
                  }}
                >
                  Discover Products
                </Button>

                <Button
                  component={Link}
                  href="/contact"
                  sx={{
                    color: "#F7F5EF",
                    border: "1px solid #91A18D",
                    borderRadius: "30px",
                    px: 3.5,
                    py: 1.5,
                    textTransform: "none",
                    fontSize: 14,

                    "&:hover": {
                      bgcolor: "rgba(255,255,255,0.08)",
                      borderColor: "#F7F5EF",
                    },
                  }}
                >
                  Get in Touch
                </Button>

              </Stack>

            </Box>

          </Box>

        </Container>
      </Box>

    </Box>
  )
}
