'use client'
import { useParams } from 'next/navigation'
import React, { useContext } from 'react'
import useFetch from '../../component/useFetch'
import Cart from '../../component/cart'
import shopContext from '../../context/fetchContext'
import { ThemeContext } from '../../context/ThemeContext'
import Link from 'next/link'

import {
    Box,
    Typography,
    Breadcrumbs,
    Chip
} from '@mui/material'

export default function Salam() {

    const params = useParams()

    const data = useFetch(
        'https://dummyjson.com/products/category/' + params.slug
    )

    const { mode } = useContext(ThemeContext)

    const green = mode ? "#273F34" : "#E4EAD0"
    const background = mode ? "#F7F5EF" : "#111A15"
    const surface = mode ? "#FFFFFF" : "#18231D"
    const muted = mode ? "#667A6B" : "#97A89B"
    const border = mode ? "#E3E6DC" : "#2B3C32"
    const soft = mode ? "#EDEFE6" : "#1E2C24"
    const accent = mode ? "#8A7548" : "#D6B96E"

    const bannerBg = mode
        ? soft
        : "linear-gradient(135deg, #1F2E25 0%, #17231C 55%, #121B16 100%)"

    const shadow = mode
        ? "none"
        : "0 12px 40px rgba(0, 0, 0, 0.35)"

    return (

        <Box
            component="main"
            sx={{
                minHeight: "100vh",
                bgcolor: background,
                color: green,
                px: { xs: 2, sm: 3, md: 5 },
                py: { xs: 3, md: 4 },
                transition: "all 0.3s ease",
            }}
        >

            <Breadcrumbs
                separator="/"
                sx={{
                    mb: 3,
                    fontSize: 13,
                    color: muted,

                    "& a": {
                        color: muted,
                        textDecoration: "none",
                        transition: "color 0.3s ease",

                        "&:hover": {
                            color: mode ? green : accent,
                        },
                    },
                }}
            >
                <Link href="/">Home</Link>

                <Link href="/categories">
                    Categories
                </Link>

                <Typography
                    sx={{
                        color: green,
                        fontSize: 13,
                        textTransform: "capitalize",
                    }}
                >
                    {params.slug.replaceAll("-", " ")}
                </Typography>

            </Breadcrumbs>

            <Box
                sx={{
                    position: "relative",
                    overflow: "hidden",
                    background: bannerBg,
                    border: `1px solid ${border}`,
                    borderRadius: "20px",
                    boxShadow: shadow,
                    px: { xs: 3, md: 6 },
                    py: { xs: 5, md: 7 },
                    mb: 4,
                }}
            >

                <Box
                    sx={{
                        position: "absolute",
                        width: 320,
                        height: 320,
                        right: -70,
                        top: -140,
                        borderRadius: "50%",
                        border: `1px solid ${mode ? green : accent}`,
                        opacity: mode ? 0.12 : 0.28,
                        pointerEvents: "none",
                    }}
                />

                <Box
                    sx={{
                        position: "absolute",
                        width: 260,
                        height: 260,
                        right: 70,
                        bottom: -180,
                        borderRadius: "50%",
                        bgcolor: mode ? green : accent,
                        opacity: mode ? 0.05 : 0.1,
                        filter: mode ? "none" : "blur(2px)",
                        pointerEvents: "none",
                    }}
                />

                <Box sx={{ position: "relative", zIndex: 1 }}>

                    <Typography
                        sx={{
                            color: accent,
                            fontSize: 11,
                            fontWeight: 600,
                            letterSpacing: 4,
                            mb: 2,
                        }}
                    >
                        EXPLORE OUR COLLECTION
                    </Typography>

                    <Typography
                        component="h1"
                        sx={{
                            fontFamily: "Georgia, serif",
                            fontSize: { xs: 34, sm: 42, md: 56 },
                            fontWeight: 500,
                            lineHeight: 1.2,
                            textTransform: "capitalize",
                            overflowWrap: "anywhere",
                            color: green,
                        }}
                    >
                        {params.slug.replaceAll("-", " ")}
                    </Typography>

                    <Typography
                        sx={{
                            color: muted,
                            fontSize: { xs: 13, md: 15 },
                            lineHeight: 1.9,
                            maxWidth: 470,
                            mt: 2,
                        }}
                    >
                        Discover our collection and find something
                        special to complement your everyday life.
                    </Typography>

                    <Chip
                        label={`${data && data.products.length || 0} Products`}
                        sx={{
                            mt: 3,
                            bgcolor: mode
                                ? surface
                                : "rgba(214, 185, 110, 0.1)",
                            color: mode ? green : accent,
                            border: `1px solid ${mode
                                    ? border
                                    : "rgba(214, 185, 110, 0.35)"
                                }`,
                            fontSize: 12,
                            fontWeight: 500,
                            borderRadius: "8px",
                        }}
                    />

                </Box>

            </Box>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    flexWrap: "wrap",
                    gap: 2,
                    pb: 2.5,
                    mb: 3,
                    borderBottom: `1px solid ${border}`,
                }}
            >

                <Box>

                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "Georgia, serif",
                            fontSize: 25,
                            fontWeight: 500,
                            color: green,
                        }}
                    >
                        Discover Products
                    </Typography>

                    <Typography
                        sx={{
                            color: muted,
                            fontSize: 12,
                            mt: 0.8,
                        }}
                    >
                        Showing {data && data.products.length || 0} products
                    </Typography>

                </Box>

                <Box
                    component={Link}
                    href="/categories"
                    sx={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 1,
                        border: `1px solid ${border}`,
                        bgcolor: surface,
                        color: green,
                        borderRadius: "9px",
                        px: 2,
                        py: 1.2,
                        fontSize: 12,
                        fontWeight: 500,
                        textDecoration: "none",
                        transition: "all 0.3s ease",

                        "&:hover": {
                            bgcolor: soft,
                            borderColor: accent,
                            color: mode ? green : accent,
                            transform: "translateX(-2px)",
                        },
                    }}
                >
                    ← All Categories
                </Box>

            </Box>

            <Box
                sx={{
                    display: "grid",

                    gridTemplateColumns: {
                        xs: "repeat(1, minmax(0, 1fr))",
                        sm: "repeat(2, minmax(0, 1fr))",
                        md: "repeat(3, minmax(0, 1fr))",
                        lg: "repeat(4, minmax(0, 1fr))",
                    },

                    gap: { xs: 2, md: 2.5 },
                    alignItems: "stretch",
                }}
            >

                {data && data.products.map((val) => {

                    return (
                        <shopContext.Provider
                            key={val.id}
                            value={val}
                        >
                            <Cart />
                        </shopContext.Provider>
                    )

                })}

            </Box>

        </Box>
    )
}
