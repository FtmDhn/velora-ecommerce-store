"use client"
import React, { useState, useContext } from "react"
import { ThemeContext } from "../context/ThemeContext"
import useFetch from "./useFetch"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import FavoriteBorder from "@mui/icons-material/FavoriteBorder"
import ShoppingCartOutlined from "@mui/icons-material/ShoppingCartOutlined"
import MenuRounded from "@mui/icons-material/MenuRounded"
import KeyboardArrowDown from "@mui/icons-material/KeyboardArrowDown"
import AccountCircleOutlined from "@mui/icons-material/AccountCircleOutlined"
import DarkLight from "./darkLight"
import Search from "./search"

import {
    AppBar,
    Toolbar,
    Box,
    Container,
    Typography,
    IconButton,
    Badge,
    Stack,
    Button,
    Drawer,
    List,
    ListItemButton,
    ListItemText,
    Divider,
    Collapse,
} from "@mui/material"

const navLinks = [
    { title: "Home", href: "/" },
    { title: "Shop", href: "/shop" },
    { title: "Categories", href: "/categories" },
    { title: "About", href: "/about" },
    { title: "Contact", href: "/contact" }
]

export default function Header() {
    const { mode } = useContext(ThemeContext)
    const pathname = usePathname()
    const [mobileOpen, setMobileOpen] = useState(false)
    const [categoryOpen, setCategoryOpen] = useState(false)
    const [mobileCategoryOpen, setMobileCategoryOpen] = useState(false)
    const categories = useFetch(
        "https://dummyjson.com/products/categories"
    )
    const green = mode ? "#273F34" : "#C9D3A8"
    const surface = mode ? "#FFFFFF" : "#18231D"
    const soft = mode ? "#EDEFE6" : "#1E2C24"
    const border = mode ? "#E3E6DC" : "#2B3C32"
    const accent = mode ? "#8A7548" : "#D6B96E"

    return (
        <>
            <AppBar
                position="sticky"
                elevation={0}
                sx={{
                    bgcolor: mode ? "#F9F7F2" : "#1C2923",
                    color: mode ? "#252525" : "#F7F5EF",
                    borderBottom: mode
                        ? "1px solid #E9E5DB"
                        : "1px solid #35483D",
                    transition: "all 0.3s ease",
                }}
            >
                <Container maxWidth="xl">

                    <Toolbar
                        disableGutters
                        sx={{
                            minHeight: { xs: 72, md: 90 },
                            gap: { xs: 1, lg: 2 },
                        }}
                    >

                        <Box
                            component={Link}
                            href="/"
                            sx={{
                                display: "flex",
                                alignItems: "center",
                                flexShrink: 0,
                            }}
                        >
                            <Image
                                src="/Velora Green Leaf Logo.png"
                                alt="Velora Logo"
                                width={160}
                                height={65}
                                style={{
                                    width: "auto",
                                    height: "auto",
                                    maxWidth: "150px",
                                    filter: mode
                                        ? "none"
                                        : "brightness(0) invert(1)",
                                    transition: "filter 0.3s ease",
                                }}
                                priority
                            />
                        </Box>

                        <Stack
                            direction="row"
                            spacing={0.5}
                            sx={{
                                display: { xs: "none", lg: "flex" },
                                ml: 2,
                            }}
                        >

                            {navLinks.map((item) => {

                                const active =
                                    item.href === "/"
                                        ? pathname === "/"
                                        : pathname === item.href ||
                                        pathname?.startsWith(item.href + "/");

                                const buttonStyle = {
                                    color: active
                                        ? green
                                        : mode
                                            ? "#303030"
                                            : "#E5E7DF",

                                    bgcolor: active
                                        ? mode
                                            ? "#E1E4D6"
                                            : "#354B3D"
                                        : "transparent",

                                    borderRadius: "30px",
                                    px: 2,
                                    py: 1,
                                    textTransform: "none",
                                    fontWeight: active ? 600 : 500,
                                    fontSize: 14,
                                    whiteSpace: "nowrap",
                                    transition: "all 0.3s ease",

                                    "&:hover": {
                                        bgcolor: mode
                                            ? "#E1E4D6"
                                            : "#354B3D",
                                        color: green,
                                    },
                                }

                                if (item.title === "Categories") {

                                    return (

                                        <Box
                                            key={item.title}

                                            onMouseEnter={() =>
                                                setCategoryOpen(true)
                                            }

                                            onMouseLeave={() =>
                                                setCategoryOpen(false)
                                            }

                                            onBlur={(e) => {
                                                if (!e.currentTarget.contains(e.relatedTarget)) {
                                                    setCategoryOpen(false);
                                                }
                                            }}

                                            onKeyDown={(e) => {
                                                if (e.key === "Escape") {
                                                    setCategoryOpen(false);
                                                }
                                            }}

                                            sx={{
                                                position: "relative",
                                            }}
                                        >

                                            <Button
                                                onClick={() => setCategoryOpen(true)}
                                                aria-expanded={categoryOpen}
                                                aria-controls="categories-dropdown"
                                                sx={{
                                                    ...buttonStyle,

                                                    bgcolor: categoryOpen
                                                        ? mode
                                                            ? "#E1E4D6"
                                                            : "#354B3D"
                                                        : buttonStyle.bgcolor,
                                                }}

                                                endIcon={
                                                    <KeyboardArrowDown
                                                        sx={{
                                                            fontSize: 18,

                                                            transform: categoryOpen
                                                                ? "rotate(180deg)"
                                                                : "rotate(0deg)",

                                                            transition: "transform 0.3s ease",
                                                        }}
                                                    />
                                                }
                                            >
                                                Categories
                                            </Button>

                                            <Box
                                                id="categories-dropdown"
                                                sx={{
                                                    position: "absolute",
                                                    top: "100%",
                                                    left: 0,
                                                    width: 260,
                                                    pt: 1.5,
                                                    zIndex: 1500,

                                                    opacity: categoryOpen
                                                        ? 1
                                                        : 0,

                                                    visibility: categoryOpen
                                                        ? "visible"
                                                        : "hidden",

                                                    transform: categoryOpen
                                                        ? "translateY(0)"
                                                        : "translateY(8px)",

                                                    pointerEvents: categoryOpen
                                                        ? "auto"
                                                        : "none",

                                                    transition: "all 0.25s ease",
                                                }}
                                            >

                                                <Box
                                                    sx={{
                                                        bgcolor: surface,
                                                        border: `1px solid ${border}`,
                                                        borderRadius: "16px",
                                                        p: 1,

                                                        boxShadow: mode
                                                            ? "0 12px 35px rgba(39,63,52,0.12)"
                                                            : "0 12px 35px rgba(0,0,0,0.4)",
                                                    }}
                                                >

                                                    <Typography
                                                        sx={{
                                                            color: accent,
                                                            fontSize: 10,
                                                            letterSpacing: 2,
                                                            fontWeight: 600,
                                                            px: 2,
                                                            pt: 1.5,
                                                            pb: 1,
                                                        }}
                                                    >
                                                        EXPLORE VELORA
                                                    </Typography>

                                                    <Box
                                                        component={Link}
                                                        href="/categories"

                                                        onClick={() =>
                                                            setCategoryOpen(false)
                                                        }

                                                        sx={{
                                                            display: "flex",
                                                            justifyContent: "space-between",
                                                            alignItems: "center",
                                                            textDecoration: "none",
                                                            color: mode ? green : accent,
                                                            fontSize: 14,
                                                            fontWeight: 600,
                                                            borderRadius: "8px",
                                                            px: 2,
                                                            py: 1.5,

                                                            "&:hover": {
                                                                bgcolor: soft,
                                                            },
                                                        }}
                                                    >
                                                        All Categories

                                                        <span>→</span>

                                                    </Box>

                                                    <Divider
                                                        sx={{
                                                            borderColor: border,
                                                            my: 0.8,
                                                        }}
                                                    />

                                                    <Box
                                                        sx={{
                                                            maxHeight: "min(340px, 55vh)",
                                                            overflowY: "auto",

                                                            "&::-webkit-scrollbar": {
                                                                width: "4px",
                                                            },

                                                            "&::-webkit-scrollbar-thumb": {
                                                                bgcolor: mode
                                                                    ? "#C5CDBB"
                                                                    : "#405348",

                                                                borderRadius: "10px",
                                                            },
                                                        }}
                                                    >

                                                        {Array.isArray(categories) &&
                                                            categories.map((val) => (

                                                                <Box
                                                                    key={val.slug}

                                                                    component={Link}

                                                                    href={
                                                                        "/categories/" + val.slug
                                                                    }

                                                                    onClick={() =>
                                                                        setCategoryOpen(false)
                                                                    }

                                                                    sx={{
                                                                        display: "flex",
                                                                        justifyContent: "space-between",
                                                                        alignItems: "center",
                                                                        textDecoration: "none",

                                                                        color: pathname ===
                                                                            "/categories/" + val.slug
                                                                            ? accent
                                                                            : green,

                                                                        bgcolor: pathname ===
                                                                            "/categories/" + val.slug
                                                                            ? soft
                                                                            : "transparent",

                                                                        fontSize: 13,
                                                                        fontWeight: 500,
                                                                        borderRadius: "8px",
                                                                        px: 2,
                                                                        py: 1.2,
                                                                        gap: 2,

                                                                        transition: "all 0.2s ease",

                                                                        "&:hover": {
                                                                            bgcolor: soft,
                                                                            color: accent,
                                                                            pl: 2.5,
                                                                        },
                                                                    }}
                                                                >

                                                                    {val.name}

                                                                    <Box
                                                                        component="span"
                                                                        sx={{
                                                                            fontSize: 17,
                                                                            opacity: 0.6,
                                                                        }}
                                                                    >
                                                                        ›
                                                                    </Box>

                                                                </Box>

                                                            ))
                                                        }

                                                    </Box>

                                                </Box>

                                            </Box>

                                        </Box>

                                    )
                                }

                                return (

                                    <Button
                                        key={item.title}
                                        component={Link}
                                        href={item.href}
                                        sx={buttonStyle}
                                    >
                                        {item.title}
                                    </Button>

                                );
                            })}

                        </Stack>

                        <Box sx={{ flexGrow: 1 }} />

                        <Box
                            sx={{
                                width: { md: 200, xl: 260 },

                                display: {
                                    xs: "none",
                                    md: "block",
                                },

                                "& .MuiTextField-root .MuiOutlinedInput-root": {

                                    bgcolor: mode
                                        ? "#F1F0E9"
                                        : "#2A3B31",

                                    "& fieldset": {
                                        borderColor: mode
                                            ? "#E2E3D9"
                                            : "#405348",
                                    },

                                    "&:hover fieldset": {
                                        borderColor: green,
                                    },

                                    "&.Mui-focused": {

                                        bgcolor: mode
                                            ? "#FFFFFF"
                                            : "#304438",

                                        "& fieldset": {
                                            borderColor: green,
                                        },
                                    },

                                    "& input": {

                                        color: mode
                                            ? "#273F34"
                                            : "#F7F5EF",

                                        "&::placeholder": {

                                            color: mode
                                                ? "#929B90"
                                                : "#A4AD96",

                                            opacity: 1,
                                        },
                                    },

                                    "& .MuiSvgIcon-root": {
                                        color: mode
                                            ? "#667A6B"
                                            : "#C9D3A8",
                                    },
                                },
                            }}
                        >
                            <Search />
                        </Box>

                        <DarkLight />

                        <Stack
                            direction="row"
                            spacing={{ xs: 0, sm: 0.5 }}
                            sx={{
                                alignItems: "center",
                                color: green,
                                transition: "color 0.3s ease",
                            }}
                        >

                            <IconButton
                                component={Link}
                                href="/wishlist"
                                color="inherit"
                                aria-label="Wishlist"
                            >
                                <Badge
                                    badgeContent={0}
                                    color="success"
                                >
                                    <FavoriteBorder />
                                </Badge>
                            </IconButton>

                            <IconButton
                                component={Link}
                                href="/basket"
                                color="inherit"
                                aria-label="Shopping cart"
                            >
                                <Badge
                                    badgeContent={0}
                                    color="success"
                                >
                                    <ShoppingCartOutlined />
                                </Badge>
                            </IconButton>

                            <IconButton
                                onClick={() => setMobileOpen(true)}

                                sx={{
                                    color: green,

                                    display: {
                                        xs: "inline-flex",
                                        lg: "none",
                                    },
                                }}

                                aria-label="Open menu"
                            >
                                <MenuRounded />
                            </IconButton>

                        </Stack>

                    </Toolbar>

                </Container>

            </AppBar>

            <Drawer
                anchor="right"
                open={mobileOpen}

                onClose={() => {
                    setMobileOpen(false);
                    setMobileCategoryOpen(false);
                }}

                slotProps={{
                    paper: {
                        sx: {
                            width: 290,

                            bgcolor: mode
                                ? "#F9F7F2"
                                : "#1C2923",

                            color: mode
                                ? "#252525"
                                : "#F7F5EF",

                            p: 2,
                        },
                    },
                }}
            >

                <Stack
                    direction="row"
                    sx={{
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 2,
                    }}
                >

                    <Typography
                        sx={{
                            fontFamily: "Georgia, serif",
                            fontSize: 26,
                            fontWeight: 700,
                            color: green,
                        }}
                    >
                        VELORA
                    </Typography>

                    <IconButton
                        component={Link}
                        href="/account"
                        color="inherit"
                        aria-label="Account"
                        onClick={() => setMobileOpen(false)}
                    >
                        <AccountCircleOutlined />
                    </IconButton>

                </Stack>

                <Box
                    sx={{
                        mb: 2,

                        "& .MuiTextField-root .MuiOutlinedInput-root": {

                            bgcolor: mode
                                ? "#F1F0E9"
                                : "#2A3B31",

                            "& fieldset": {
                                borderColor: mode
                                    ? "#E2E3D9"
                                    : "#405348",
                            },

                            "&:hover fieldset": {
                                borderColor: green,
                            },

                            "&.Mui-focused": {

                                bgcolor: mode
                                    ? "#FFFFFF"
                                    : "#304438",

                                "& fieldset": {
                                    borderColor: green,
                                },
                            },

                            "& input": {

                                color: mode
                                    ? "#273F34"
                                    : "#F7F5EF",

                                "&::placeholder": {

                                    color: mode
                                        ? "#929B90"
                                        : "#A4AD96",

                                    opacity: 1,
                                },
                            },

                            "& .MuiSvgIcon-root": {
                                color: green,
                            },
                        },
                    }}
                >
                    <Search />
                </Box>

                <Divider
                    sx={{
                        borderColor: mode
                            ? "#E9E5DB"
                            : "#35483D",
                    }}
                />

                <List>

                    {navLinks.map((item) => {

                        if (item.title === "Categories") {

                            return (

                                <React.Fragment key={item.title}>

                                    <ListItemButton

                                        onClick={() =>
                                            setMobileCategoryOpen(!mobileCategoryOpen)
                                        }

                                        aria-expanded={mobileCategoryOpen}

                                        aria-controls="mobile-category-list"

                                        sx={{
                                            borderRadius: 2,
                                            mb: 1,
                                            color: green,

                                            bgcolor: mobileCategoryOpen
                                                ? soft
                                                : "transparent",

                                            "&:hover": {
                                                bgcolor: soft,
                                            },
                                        }}
                                    >

                                        <ListItemText primary="Categories" />

                                        <KeyboardArrowDown
                                            sx={{
                                                fontSize: 20,

                                                transform: mobileCategoryOpen
                                                    ? "rotate(180deg)"
                                                    : "rotate(0deg)",

                                                transition: "transform 0.3s ease",
                                            }}
                                        />

                                    </ListItemButton>

                                    <Collapse
                                        in={mobileCategoryOpen}
                                        timeout="auto"
                                        unmountOnExit
                                    >

                                        <List
                                            id="mobile-category-list"
                                            disablePadding
                                            sx={{
                                                ml: 2,
                                                mb: 2,
                                                pl: 1,
                                                maxHeight: 350,
                                                overflowY: "auto",
                                                borderLeft: `1px solid ${border}`,

                                                "&::-webkit-scrollbar": {
                                                    width: "4px",
                                                },

                                                "&::-webkit-scrollbar-thumb": {
                                                    bgcolor: mode
                                                        ? "#C5CDBB"
                                                        : "#405348",
                                                    borderRadius: "10px",
                                                },
                                            }}
                                        >

                                            <ListItemButton
                                                component={Link}
                                                href="/categories"

                                                onClick={() => {
                                                    setMobileOpen(false);
                                                    setMobileCategoryOpen(false);
                                                }}

                                                sx={{
                                                    color: mode
                                                        ? green
                                                        : accent,

                                                    borderRadius: 2,

                                                    "&:hover": {
                                                        bgcolor: soft,
                                                    },
                                                }}
                                            >

                                                <ListItemText
                                                    primary="All Categories"

                                                    slotProps={{
                                                        primary: {
                                                            sx: {
                                                                fontSize: 13,
                                                                fontWeight: 700,
                                                            },
                                                        },
                                                    }}
                                                />

                                            </ListItemButton>

                                            {Array.isArray(categories) &&
                                                categories.map((val) => (

                                                    <ListItemButton
                                                        key={val.slug}

                                                        component={Link}

                                                        href={
                                                            "/categories/" + val.slug
                                                        }

                                                        onClick={() => {
                                                            setMobileOpen(false);
                                                            setMobileCategoryOpen(false);
                                                        }}

                                                        selected={
                                                            pathname ===
                                                            "/categories/" + val.slug
                                                        }

                                                        sx={{
                                                            color: green,
                                                            borderRadius: 2,
                                                            py: 0.7,

                                                            "&:hover": {
                                                                bgcolor: soft,
                                                                color: accent,
                                                            },

                                                            "&.Mui-selected": {
                                                                bgcolor: soft,
                                                                color: accent,
                                                            },
                                                        }}
                                                    >

                                                        <ListItemText
                                                            primary={val.name}

                                                            slotProps={{
                                                                primary: {
                                                                    sx: {
                                                                        fontSize: 13,
                                                                    },
                                                                },
                                                            }}
                                                        />

                                                    </ListItemButton>

                                                ))
                                            }

                                        </List>

                                    </Collapse>

                                </React.Fragment>

                            )
                        }

                        return (

                            <ListItemButton
                                key={item.title}

                                component={Link}

                                href={item.href}

                                onClick={() => {
                                    setMobileOpen(false);
                                    setMobileCategoryOpen(false);
                                }}

                                selected={pathname === item.href}

                                sx={{
                                    borderRadius: 2,
                                    mb: 1,
                                    color: green,

                                    "&.Mui-selected": {
                                        bgcolor: mode
                                            ? "#E1E4D6"
                                            : "#354B3D",
                                    },

                                    "&:hover, &.Mui-selected:hover": {
                                        bgcolor: mode
                                            ? "#E1E4D6"
                                            : "#405548",
                                    },
                                }}
                            >
                                <ListItemText primary={item.title} />
                            </ListItemButton>

                        )
                    })}

                </List>

            </Drawer>

        </>
    )
}