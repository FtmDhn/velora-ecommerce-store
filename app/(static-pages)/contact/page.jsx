"use client"
import React, { useContext } from "react"
import Image from "next/image"
import { ThemeContext } from "../context/ThemeContext"
import {
    Box,
    Container,
    Typography,
    Stack,
    IconButton,
    Divider,
    Chip,
} from "@mui/material"
import GitHubIcon from "@mui/icons-material/GitHub"
import LinkedInIcon from "@mui/icons-material/LinkedIn"
import InstagramIcon from "@mui/icons-material/Instagram"
import MailOutlineIcon from "@mui/icons-material/MailOutlineOutlined"
import AutoAwesomeOutlinedIcon from "@mui/icons-material/AutoAwesomeOutlined"
import CodeOutlinedIcon from "@mui/icons-material/CodeOutlined"
import SpaOutlinedIcon from "@mui/icons-material/SpaOutlined"

export default function Contact() {
    const { mode } = useContext(ThemeContext)
    const green = mode ? "#273F34" : "#C9D3A8"
    const background = mode ? "#F7F5EF" : "#202D26"
    const surface = mode ? "#FFFFFF" : "#26382E"
    const text = mode ? "#273F34" : "#F7F5EF"
    const muted = mode ? "#667A6B" : "#B8C5B8"
    const border = mode ? "#E3E6DC" : "#405348"
    const soft = mode ? "#EDEFE6" : "#304438"

    const socials = [
        {
            name: "GitHub",
            href: "https://github.com/FtmDhn",
            icon: <GitHubIcon />,
        },
        {
            name: "Email",
            href: "mailto:ftm.dhgni@gmail.com",
            icon: <MailOutlineIcon />,
        },
        {
            name: "LinkedIn",
            href: "https://ir.linkedin.com/in/fatemeh-dehghani-060973314",
            icon: <LinkedInIcon />,
        },
        {
            name: "Instagram",
            href: "https://instagram.com/ftm.dehgni",
            icon: <InstagramIcon />,
        },
    ]

    return (
        <Box
            component="main"
            sx={{
                minHeight: "80vh",
                bgcolor: background,
                color: text,
                py: { xs: 5, md: 8 },
                transition: "all 0.3s ease",
            }}
        >

            <Container maxWidth="md">

                <Box sx={{ textAlign: "center", mb: 5 }}>

                    <Typography
                        sx={{
                            color: muted,
                            fontSize: 11,
                            fontWeight: 600,
                            letterSpacing: 4,
                            textTransform: "uppercase",
                            mb: 1.5,
                        }}
                    >
                        Behind the experience
                    </Typography>

                    <Typography
                        component="h1"
                        sx={{
                            fontFamily: "Georgia, serif",
                            fontSize: { xs: 36, md: 52 },
                            fontWeight: 500,
                            color: green,
                            mb: 1.5,
                        }}
                    >
                        Let's Connect.
                    </Typography>

                    <Typography
                        sx={{
                            color: muted,
                            fontSize: 14,
                        }}
                    >
                        A little about the developer behind VELORA.
                    </Typography>

                </Box>

                <Box
                    sx={{
                        position: "relative",
                        overflow: "hidden",
                        maxWidth: 650,
                        mx: "auto",
                        bgcolor: surface,
                        border: `1px solid ${border}`,
                        borderRadius: "24px",
                        px: { xs: 3, md: 6 },
                        py: { xs: 4, md: 5 },
                        textAlign: "center",
                        boxShadow: mode
                            ? "0 15px 50px rgba(39,63,52,0.07)"
                            : "0 15px 50px rgba(0,0,0,0.15)",
                        transition: "all 0.3s ease",
                    }}
                >

                    <Box
                        sx={{
                            position: "absolute",
                            width: 220,
                            height: 220,
                            top: -110,
                            right: -90,
                            bgcolor: mode ? "#DDE5CD" : "#405548",
                            borderRadius: "50%",
                            filter: "blur(50px)",
                            opacity: 0.5,
                            pointerEvents: "none",
                        }}
                    />

                    <Box
                        sx={{
                            position: "absolute",
                            width: 200,
                            height: 200,
                            bottom: -100,
                            left: -80,
                            bgcolor: mode ? "#E9DFC9" : "#354B3D",
                            borderRadius: "50%",
                            filter: "blur(50px)",
                            opacity: 0.4,
                            pointerEvents: "none",
                        }}
                    />

                    <Box sx={{ position: "relative", zIndex: 1 }}>

                        <Box
                            sx={{
                                position: "relative",
                                width: 132,
                                height: 132,
                                mx: "auto",
                                mb: 3,
                                p: 0.7,
                                bgcolor: soft,
                                border: `1px solid ${border}`,
                                borderRadius: "50%",
                            }}
                        >

                            <Box
                                sx={{
                                    position: "relative",
                                    width: "100%",
                                    height: "100%",
                                    borderRadius: "50%",
                                    overflow: "hidden",
                                }}
                            >
                                <Image
                                    src="/profile.png"
                                    alt="Fatemeh Dehghani"
                                    fill
                                    sizes="132px"
                                    priority
                                    style={{
                                        objectFit: "cover",
                                        objectPosition: "center",
                                    }}
                                />
                            </Box>

                            <Box
                                sx={{
                                    position: "absolute",
                                    bottom: 5,
                                    right: 5,
                                    width: 23,
                                    height: 23,
                                    bgcolor: "#79A47C",
                                    border: `4px solid ${surface}`,
                                    borderRadius: "50%",
                                }}
                            />

                        </Box>

                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: { xs: 28, md: 35 },
                                color: green,
                                fontWeight: 500,
                                mb: 2,
                            }}
                        >
                            Fatemeh Dehghani
                        </Typography>

                        <Chip
                            icon={<CodeOutlinedIcon />}
                            label="FRONT-END DEVELOPER"
                            sx={{
                                bgcolor: soft,
                                color: green,
                                border: `1px solid ${border}`,
                                borderRadius: "30px",
                                px: 1,
                                fontSize: 10,
                                letterSpacing: 1.5,
                                fontWeight: 600,

                                "& .MuiChip-icon": {
                                    color: green,
                                    fontSize: 17,
                                },
                            }}
                        />

                        <Typography
                            sx={{
                                mt: 3,
                                fontSize: 14,
                                lineHeight: 2,
                                color: muted,
                            }}
                        >
                            Hi! I'm Fatemeh, a Computer Engineering graduate
                            and Front-End Developer passionate about creating
                            beautiful, responsive, and user-friendly digital
                            experiences.
                            I enjoy turning ideas into interactive interfaces
                            and exploring modern web technologies.
                        </Typography>

                        <Box
                            sx={{
                                bgcolor: soft,
                                border: `1px solid ${border}`,
                                borderRadius: "16px",
                                p: 3,
                                mt: 3,
                                textAlign: "left",
                            }}
                        >

                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{
                                    alignItems: "center",
                                    mb: 1.5,
                                }}
                            >
                                <SpaOutlinedIcon
                                    sx={{ color: green, fontSize: 22 }}
                                />

                                <Typography
                                    sx={{
                                        color: green,
                                        fontWeight: 600,
                                        fontSize: 16,
                                    }}
                                >
                                    About VELORA
                                </Typography>
                            </Stack>

                            <Typography
                                sx={{
                                    color: muted,
                                    fontSize: 13,
                                    lineHeight: 1.9,
                                }}
                            >
                                VELORA is a modern e-commerce project built
                                with Next.js and Material UI. This project
                                represents another step in my development
                                journey, allowing me to explore API integration,
                                custom hooks, Context API, dynamic routing,
                                product sorting, pagination, and interactive
                                user interfaces.
                            </Typography>

                            <Box
                                sx={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    gap: 0.8,
                                    mt: 2,
                                }}
                            >
                                {[
                                    "Next.js",
                                    "React",
                                    "JavaScript",
                                    "Material UI",
                                    "REST API",
                                    "Context API",
                                ].map((tech) => (

                                    <Chip
                                        key={tech}
                                        label={tech}
                                        size="small"
                                        sx={{
                                            bgcolor: surface,
                                            color: green,
                                            border: `1px solid ${border}`,
                                            borderRadius: "7px",
                                            fontSize: 11,
                                        }}
                                    />

                                ))}
                            </Box>

                        </Box>

                        <Divider
                            sx={{
                                my: 3.5,
                                borderColor: border,
                            }}
                        />

                        <Box
                            component="a"
                            href="mailto:ftm.dhgni@gmail.com"
                            sx={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 1,
                                color: green,
                                textDecoration: "none",
                                fontSize: 14,
                                fontWeight: 500,
                                transition: "color 0.3s ease",

                                "&:hover": {
                                    color: "#B69A57",
                                },
                            }}
                        >
                            <MailOutlineIcon sx={{ fontSize: 19 }} />

                            ftm.dhgni@gmail.com

                        </Box>

                        <Stack
                            direction="row"
                            spacing={1.5}
                            sx={{
                                justifyContent: "center",
                                alignItems: "center",
                                mt: 3,
                            }}
                        >
                            {socials.map((social) => (

                                <IconButton
                                    key={social.name}
                                    component="a"
                                    href={social.href}
                                    target={
                                        social.name === "Email"
                                            ? undefined
                                            : "_blank"
                                    }
                                    rel="noopener noreferrer"
                                    aria-label={social.name}
                                    sx={{
                                        width: 45,
                                        height: 45,
                                        bgcolor: green,
                                        color: mode
                                            ? "#FFFFFF"
                                            : "#273F34",
                                        borderRadius: "12px",
                                        transition: "all 0.3s ease",

                                        "&:hover": {
                                            bgcolor: "#B69A57",
                                            color: "#FFFFFF",
                                            transform: "translateY(-4px)",
                                        },

                                        "& .MuiSvgIcon-root": {
                                            fontSize: 21,
                                        },
                                    }}
                                >
                                    {social.icon}
                                </IconButton>

                            ))}
                        </Stack>

                        <Stack
                            direction="row"
                            spacing={0.8}
                            sx={{
                                justifyContent: "center",
                                alignItems: "center",
                                mt: 4,
                            }}
                        >
                            <AutoAwesomeOutlinedIcon
                                sx={{
                                    color: "#B69A57",
                                    fontSize: 17,
                                }}
                            />

                            <Typography
                                sx={{
                                    fontSize: 12,
                                    color: muted,
                                }}
                            >
                                Designed with care. Built with passion.
                            </Typography>

                        </Stack>

                        <Typography
                            sx={{
                                mt: 2,
                                color: muted,
                                fontSize: 9,
                                letterSpacing: 3,
                                opacity: 0.7,
                            }}
                        >
                            VELORA · THE ART OF EVERYDAY LIVING
                        </Typography>
                    </Box>
                </Box>
            </Container>
        </Box>
    )
}
