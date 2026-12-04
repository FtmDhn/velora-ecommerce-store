"use client"
import React, { useState, useContext, useEffect } from "react"
import { ThemeContext } from "../context/ThemeContext"
import Link from "next/link"
import Image from "next/image"

import {
    Box,
    Container,
    Typography,
    Stack,
    Grid,
    TextField,
    Button,
    IconButton,
    Divider
} from "@mui/material"

import InstagramIcon from "@mui/icons-material/Instagram"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import GitHubIcon from "@mui/icons-material/GitHub"
import ArrowForwardIcon from "@mui/icons-material/ArrowForward"
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined"
import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined"

const shopLinks = [
    { title: "All Products", href: "/shop" },
    { title: "Categories", href: "/categories" },
    { title: "Wishlist", href: "/wishlist" },
    { title: "Shopping Cart", href: "/basket" }
]

const companyLinks = [
    { title: "About Us", href: "/about" },
    { title: "Contact Us", href: "/contact" },
    { title: "Privacy Policy", href: "#" },
    { title: "Terms & Conditions", href: "#" }
]

export default function Footer() {

    const { mode } = useContext(ThemeContext)

    const [email, setEmail] = useState("")
    const [year, setYear] = useState(null)

    useEffect(() => {
        setYear(new Date().getFullYear())
    }, [])

    const green = mode ? "#273F34" : "#14221B"
    const cream = "#F7F5EF"
    const muted = "#B8C5B8"
    const accent = "#D6B96E"

    const developerBg = mode
        ? "#31483C"
        : "#18231D"

    const githubUrl = "https://github.com/FtmDhn"

    const footerLinkStyle = {
        color: muted,
        textDecoration: "none",
        fontSize: "13px",
        transition: "all 0.25s ease",

        "&:hover": {
            color: "#FFFFFF",
            transform: "translateX(4px)",
        }
    }

    const handleSubscribe = (e) => {
        e.preventDefault()
    }

    return (

        <Box
            component="footer"
            sx={{
                bgcolor: green,
                color: cream,
                transition: "background-color 0.3s ease",
            }}
        >

            <Container maxWidth="xl">

                <Box
                    sx={{
                        py: 3,
                        borderBottom: "1px solid rgba(255,255,255,0.15)",
                    }}
                >

                    <Grid
                        container
                        spacing={3}
                        sx={{ alignItems: "center" }}
                    >

                        <Grid size={{ xs: 12, md: 6 }}>

                            <Typography
                                sx={{
                                    fontFamily: "Georgia, serif",
                                    fontSize: { xs: 24, md: 30 },
                                    fontWeight: 500,
                                    lineHeight: 1.2,
                                    mb: 1,
                                }}
                            >
                                A little something

                                <Box
                                    component="span"
                                    sx={{ color: "#C9D3A8" }}
                                >
                                    {" "}special.
                                </Box>

                            </Typography>

                            <Typography
                                sx={{
                                    color: muted,
                                    fontSize: 13,
                                    lineHeight: 1.6,
                                    maxWidth: 400,
                                }}
                            >
                                Be the first to discover new collections,
                                curated favorites, and exclusive offers.
                            </Typography>

                        </Grid>


                        <Grid size={{ xs: 12, md: 6 }}>

                            <Box
                                component="form"
                                onSubmit={handleSubscribe}
                                sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    bgcolor: mode
                                        ? "#FFFFFF"
                                        : "#2A3B31",

                                    borderRadius: "50px",
                                    p: "4px",
                                    maxWidth: 480,
                                    ml: { md: "auto" },
                                    transition: "all 0.3s ease",
                                }}
                            >

                                <TextField
                                    type="email"
                                    placeholder="Enter your email address"
                                    variant="standard"
                                    fullWidth
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}

                                    slotProps={{
                                        input: {
                                            disableUnderline: true,

                                            startAdornment: (
                                                <EmailOutlinedIcon
                                                    sx={{
                                                        color: mode
                                                            ? "#849187"
                                                            : "#B8C5B8",
                                                        fontSize: 18,
                                                        mr: 1,
                                                    }}
                                                />
                                            ),
                                        },
                                    }}

                                    sx={{
                                        px: 2,

                                        "& input": {
                                            fontSize: 12,
                                            color: mode
                                                ? "#273F34"
                                                : "#F7F5EF",

                                            "&::placeholder": {
                                                color: mode
                                                    ? "#849187"
                                                    : "#B8C5B8",
                                                opacity: 1,
                                            },
                                        },
                                    }}
                                />

                                <Button
                                    type="submit"
                                    variant="contained"
                                    endIcon={<ArrowForwardIcon />}
                                    sx={{
                                        bgcolor: mode
                                            ? "#273F34"
                                            : "#C9D3A8",

                                        color: mode
                                            ? "#FFFFFF"
                                            : "#14221B",

                                        borderRadius: "50px",
                                        px: 2.5,
                                        py: 1,
                                        textTransform: "none",
                                        fontSize: 12,
                                        whiteSpace: "nowrap",
                                        boxShadow: "none",

                                        "&:hover": {
                                            bgcolor: mode
                                                ? "#405C4B"
                                                : "#DCE4C4",
                                            boxShadow: "none",
                                        },
                                    }}
                                >
                                    Subscribe
                                </Button>

                            </Box>

                        </Grid>

                    </Grid>

                </Box>

                <Grid
                    container
                    spacing={{ xs: 3, md: 3 }}
                    sx={{
                        py: { xs: 3, md: 4 },
                        alignItems: "flex-start",
                    }}
                >

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Typography
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: 30,
                                fontWeight: 700,
                                letterSpacing: 3,
                                mb: 1,
                            }}
                        >
                            VELORA

                            <Box
                                component="span"
                                sx={{ color: "#C9D3A8" }}
                            >
                                .
                            </Box>

                        </Typography>

                        <Typography
                            sx={{
                                color: muted,
                                fontSize: 13,
                                lineHeight: 1.7,
                                maxWidth: 290,
                                mb: 2,
                            }}
                        >
                            Thoughtfully curated essentials for a
                            more beautiful everyday. Discover
                            pieces you'll love, all in one place.
                        </Typography>

                        <Stack direction="row" spacing={1}>

                            {[
                                {
                                    Icon: InstagramIcon,
                                    label: "Instagram",
                                    href: "https://www.instagram.com/ftm.dehgni/",
                                },
                                {
                                    Icon: LinkedInIcon,
                                    label: "LinkedIn",
                                    href: "https://www.linkedin.com/in/fatemeh-dehghani-060973314/",
                                },
                                {
                                    Icon: GitHubIcon,
                                    label: "GitHub",
                                    href: githubUrl,
                                },

                            ].map(({ Icon, label, href }) => (

                                <IconButton
                                    key={label}
                                    component="a"
                                    href={href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={label}

                                    sx={{
                                        color: cream,
                                        border: "1px solid rgba(255,255,255,0.25)",
                                        width: 34,
                                        height: 34,
                                        transition: "all 0.3s",

                                        "&:hover": {
                                            bgcolor: "#C9D3A8",
                                            color: green,
                                            transform: "translateY(-3px)",
                                        },
                                    }}
                                >
                                    <Icon sx={{ fontSize: 17 }} />
                                </IconButton>

                            ))}

                        </Stack>

                    </Grid>

                    <Grid size={{ xs: 6, sm: 3, lg: 2 }}>

                        <Typography
                            sx={{
                                fontSize: 14,
                                fontWeight: 600,
                                mb: 1.5,
                                color: cream,
                            }}
                        >
                            Explore
                        </Typography>

                        <Stack spacing={1}>

                            {shopLinks.map((link) => (

                                <Box
                                    key={link.title}
                                    component={Link}
                                    href={link.href}
                                    sx={footerLinkStyle}
                                >
                                    {link.title}
                                </Box>

                            ))}

                        </Stack>

                    </Grid>

                    <Grid size={{ xs: 6, sm: 3, lg: 2 }}>

                        <Typography
                            sx={{
                                fontSize: 14,
                                fontWeight: 600,
                                mb: 1.5,
                                color: cream,
                            }}
                        >
                            Company
                        </Typography>

                        <Stack spacing={1}>

                            {companyLinks.map((link) => (

                                <Box
                                    key={link.title}
                                    component={Link}
                                    href={link.href}
                                    sx={footerLinkStyle}
                                >
                                    {link.title}
                                </Box>

                            ))}

                        </Stack>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 2 }}>

                        <Typography
                            sx={{
                                fontSize: 14,
                                fontWeight: 600,
                                mb: 1.5,
                                color: cream,
                            }}
                        >
                            Get in Touch
                        </Typography>

                        <Stack spacing={1.5}>

                            <Stack
                                direction="row"
                                spacing={1.5}
                                sx={{ alignItems: "center" }}
                            >

                                <EmailOutlinedIcon
                                    sx={{
                                        color: "#C9D3A8",
                                        fontSize: 18,
                                    }}
                                />

                                <Typography
                                    sx={{
                                        color: muted,
                                        fontSize: 13,
                                    }}
                                >
                                    Contact us through our contact page
                                </Typography>

                            </Stack>


                            <Stack
                                direction="row"
                                spacing={1.5}
                                sx={{ alignItems: "center" }}
                            >

                                <LocationOnOutlinedIcon
                                    sx={{
                                        color: "#C9D3A8",
                                        fontSize: 18,
                                    }}
                                />

                                <Typography
                                    sx={{
                                        color: muted,
                                        fontSize: 13,
                                    }}
                                >
                                    Online Store
                                </Typography>

                            </Stack>


                            <Button
                                component={Link}
                                href="/contact"
                                endIcon={<ArrowForwardIcon />}
                                sx={{
                                    color: "#C9D3A8",
                                    textTransform: "none",
                                    justifyContent: "flex-start",
                                    px: 0,
                                    fontSize: 12,

                                    "&:hover": {
                                        color: "#FFFFFF",
                                    },
                                }}
                            >
                                Send us a message
                            </Button>

                        </Stack>

                    </Grid>

                    <Grid size={{ xs: 12, sm: 6, lg: 3 }}>

                        <Box
                            sx={{
                                position: "relative",
                                overflow: "hidden",
                                bgcolor: developerBg,
                                border: "1px solid rgba(214,185,110,0.25)",
                                borderRadius: "16px",
                                p: 2,
                                transition: "all 0.3s ease",

                                "&:hover": {
                                    borderColor: "rgba(214,185,110,0.65)",
                                    boxShadow: "0 8px 30px rgba(0,0,0,0.12)",
                                },
                            }}
                        >

                            <Box
                                sx={{
                                    position: "absolute",
                                    width: 150,
                                    height: 150,
                                    borderRadius: "50%",
                                    border: "1px solid rgba(214,185,110,0.12)",
                                    right: -70,
                                    top: -80,
                                    pointerEvents: "none",
                                }}
                            />

                            <Typography
                                sx={{
                                    color: accent,
                                    fontSize: 10,
                                    fontWeight: 600,
                                    letterSpacing: 2.2,
                                    mb: 2,
                                }}
                            >
                                BEHIND THE PROJECT
                            </Typography>


                            <Stack
                                direction="row"
                                spacing={1.5}
                                sx={{
                                    alignItems: "center",
                                    position: "relative",
                                    zIndex: 1,
                                }}
                            >

                                <Box
                                    component="a"
                                    href={githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Open my GitHub profile"

                                    sx={{
                                        bgcolor: "#FFFFFF",
                                        borderRadius: "10px",
                                        p: 1,
                                        flexShrink: 0,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        border: "1px solid rgba(214,185,110,0.5)",
                                        transition: "transform 0.3s ease",

                                        "&:hover": {
                                            transform: "scale(1.04)",
                                        },
                                    }}
                                >

                                    <Image
                                        src="/qrcode_github.com.png"
                                        alt="GitHub profile QR code"
                                        width={88}
                                        height={88}
                                        unoptimized
                                        style={{
                                            display: "block",
                                            objectFit: "contain",
                                        }}
                                    />

                                </Box>

                                <Box sx={{ flex: 1, minWidth: 0 }}>

                                    <Typography
                                        sx={{
                                            fontFamily: "Georgia, serif",
                                            color: cream,
                                            fontSize: 17,
                                            fontWeight: 500,
                                            lineHeight: 1.4,
                                            mb: 0.5,
                                        }}
                                    >
                                        Fatemeh Dehghani
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: muted,
                                            fontSize: 11,
                                            lineHeight: 1.6,
                                            mb: 1,
                                        }}
                                    >
                                        Front-End Developer
                                    </Typography>

                                    <Box
                                        component="a"
                                        href={githubUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"

                                        sx={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 0.7,
                                            color: accent,
                                            textDecoration: "none",
                                            fontSize: 11,
                                            fontWeight: 500,
                                            transition: "all 0.3s ease",

                                            "&:hover": {
                                                color: "#F7F5EF",
                                            },

                                            "&:hover .github-arrow": {
                                                transform: "translateX(3px)",
                                            },
                                        }}
                                    >

                                        <GitHubIcon
                                            sx={{ fontSize: 14 }}
                                        />

                                        View GitHub

                                        <ArrowForwardIcon
                                            className="github-arrow"
                                            sx={{
                                                fontSize: 12,
                                                transition: "transform 0.3s ease",
                                            }}
                                        />

                                    </Box>

                                </Box>

                            </Stack>

                            <Typography
                                sx={{
                                    color: muted,
                                    fontSize: 11,
                                    lineHeight: 1.7,
                                    mt: 1.5,
                                }}
                            >
                                Scan to explore my GitHub and discover
                                more of my projects.
                            </Typography>

                            <Divider
                                sx={{
                                    my: 1.5,
                                    borderColor: "rgba(255,255,255,0.12)",
                                }}
                            />

                            <Typography
                                sx={{
                                    color: muted,
                                    fontSize: 9,
                                    letterSpacing: 1.5,
                                    fontWeight: 500,
                                    mb: 1,
                                }}
                            >
                                BUILT WITH
                            </Typography>

                            <Stack
                                direction="row"
                                sx={{
                                    flexWrap: "wrap",
                                    gap: 0.7,
                                }}
                            >

                                {["Next.js", "React", "Material UI"].map((tech) => (

                                    <Box
                                        key={tech}
                                        sx={{
                                            bgcolor: "rgba(255,255,255,0.05)",
                                            border: "1px solid rgba(255,255,255,0.13)",
                                            borderRadius: "5px",
                                            color: "#C9D3A8",
                                            fontSize: 10,
                                            px: 1,
                                            py: 0.5,
                                        }}
                                    >
                                        {tech}
                                    </Box>

                                ))}

                            </Stack>

                        </Box>

                    </Grid>

                </Grid>


                <Divider
                    sx={{
                        borderColor: "rgba(255,255,255,0.15)",
                    }}
                />

                <Stack
                    direction={{ xs: "column", md: "row" }}
                    spacing={1}
                    sx={{
                        py: 1.5,
                        justifyContent: "space-between",
                        alignItems: "center",
                    }}
                >

                    <Typography
                        sx={{
                            color: muted,
                            fontSize: 11,
                        }}
                    >
                        © {year} VELORA. All rights reserved.
                    </Typography>

                    <Typography
                        sx={{
                            color: muted,
                            fontSize: 11,
                            textAlign: "center",
                        }}
                    >
                        Designed with care · Everyday, Elevated.
                    </Typography>

                    <Stack direction="row" spacing={2}>

                        <Box
                            component={Link}
                            href="#"
                            sx={{
                                ...footerLinkStyle,
                                fontSize: 11,
                            }}
                        >
                            Privacy
                        </Box>

                        <Box
                            component={Link}
                            href="#"
                            sx={{
                                ...footerLinkStyle,
                                fontSize: 11,
                            }}
                        >
                            Terms
                        </Box>

                    </Stack>

                </Stack>

            </Container>

        </Box>

    )
}