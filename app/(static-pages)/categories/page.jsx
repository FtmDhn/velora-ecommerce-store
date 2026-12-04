'use client'
import React, { useContext } from 'react'
import useFetch from '../component/useFetch'
import Link from 'next/link'
import Image from 'next/image'
import { ThemeContext } from '../context/ThemeContext'

import {
    Box,
    Typography,
    Container,
    Breadcrumbs,
    Button
} from '@mui/material'

import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined'

export default function Categories() {

    const data = useFetch('https://dummyjson.com/products/categories')

    const products = useFetch('https://dummyjson.com/products?limit=0')

    const { mode } = useContext(ThemeContext)

    const green = mode ? "#273F34" : "#E4EAD0"
    const background = mode ? "#F7F5EF" : "#111A15"
    const surface = mode ? "#FFFFFF" : "#18231D"
    const muted = mode ? "#667A6B" : "#97A89B"
    const border = mode ? "#E3E6DC" : "#2B3C32"
    const soft = mode ? "#EDEFE6" : "#1E2C24"
    const accent = mode ? "#8A7548" : "#D6B96E"

    const featured = [
        {
            slug: "beauty",
            description: "Makeup & Everyday Beauty",
            image: "/categories/featured-beauty.jpg"
        },
        {
            slug: "womens-dresses",
            description: "Timeless Styles & Everyday Fashion",
            image: "/categories/featured-fashion.jpg"
        },
        {
            slug: "furniture",
            description: "Create a Space You Love",
            image: "/categories/featured-home.jpg"
        }
    ]

    return (
        <Box
            component="main"
            sx={{
                bgcolor: background,
                color: green,
                minHeight: "100vh",
                py: { xs: 2, md: 3 },
                transition: "background-color 0.3s ease"
            }}
        >

            <Container maxWidth="xl">

                <Box
                    sx={{
                        position: "relative",
                        overflow: "hidden",
                        minHeight: { xs: 280, md: 340 },
                        borderRadius: "22px",
                        border: `1px solid ${border}`,
                        display: "flex",
                        alignItems: "center",
                        bgcolor: mode ? "#E8E3D5" : "#1E2C24",

                        backgroundImage: mode
                            ? `linear-gradient(
                                90deg,
                                rgba(247,245,239,0.98) 0%,
                                rgba(247,245,239,0.85) 35%,
                                rgba(247,245,239,0.05) 75%
                            ), url('/categories/category-hero.jpg')`
                            : `linear-gradient(
                                90deg,
                                rgba(17,26,21,0.98) 0%,
                                rgba(17,26,21,0.88) 35%,
                                rgba(17,26,21,0.15) 100%
                            ), url('/categories/category-hero.jpg')`,

                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        px: { xs: 3, sm: 6, md: 10 },
                        py: 5
                    }}
                >

                    <Box sx={{ maxWidth: 500 }}>

                        <Typography
                            sx={{
                                fontSize: 11,
                                fontWeight: 600,
                                letterSpacing: 5,
                                color: accent,
                                mb: 2
                            }}
                        >
                            CATEGORIES
                        </Typography>

                        <Typography
                            component="h1"
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: {
                                    xs: 34,
                                    sm: 44,
                                    md: 56
                                },
                                fontWeight: 500,
                                lineHeight: 1.2,
                                color: green
                            }}
                        >
                            Shop by Category
                        </Typography>

                        <Typography
                            sx={{
                                mt: 2,
                                color: muted,
                                fontSize: { xs: 14, md: 16 },
                                lineHeight: 1.9,
                                maxWidth: 360
                            }}
                        >
                            Explore our curated categories and find
                            exactly what you need.
                        </Typography>

                    </Box>

                </Box>

                <Breadcrumbs
                    separator="›"
                    sx={{
                        my: 3,
                        color: muted,
                        fontSize: 13,

                        "& a": {
                            color: muted,
                            textDecoration: "none",
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 0.8,

                            "&:hover": {
                                color: accent
                            }
                        }
                    }}
                >

                    <Link href="/">
                        <HomeOutlinedIcon sx={{ fontSize: 18 }} />
                        Home
                    </Link>

                    <Typography
                        sx={{
                            color: green,
                            fontSize: 13
                        }}
                    >
                        Categories
                    </Typography>

                </Breadcrumbs>

                <Box
                    id="all-categories"
                    sx={{
                        mb: { xs: 6, md: 8 },
                        scrollMarginTop: "120px"
                    }}
                >

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 2,
                            mb: 3
                        }}
                    >

                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: { xs: 27, md: 36 },
                                fontWeight: 500,
                                color: green
                            }}
                        >
                            Explore Categories
                        </Typography>

                        <Typography
                            sx={{
                                color: muted,
                                fontSize: 13
                            }}
                        >
                            {data?.length || 0} Categories
                        </Typography>

                    </Box>

                    <Box
                        sx={{
                            display: "grid",

                            gridTemplateColumns: {
                                xs: "repeat(2, minmax(0, 1fr))",
                                sm: "repeat(3, minmax(0, 1fr))",
                                md: "repeat(5, minmax(0, 1fr))",
                                lg: "repeat(8, minmax(0, 1fr))"
                            },

                            gap: { xs: 1.5, md: 2 }
                        }}
                    >

                        {data && data.map((val) => {

                            const categoryProducts =
                                products?.products?.filter(
                                    item => item.category === val.slug
                                ) || []

                            return (

                                <Box
                                    key={val.slug}
                                    component={Link}
                                    href={'/categories/' + val.slug}
                                    sx={{
                                        position: "relative",
                                        overflow: "hidden",
                                        textDecoration: "none",
                                        bgcolor: mode ? "#F0EDE3" : surface,
                                        border: `1px solid ${border}`,
                                        borderRadius: "16px",
                                        textAlign: "center",
                                        p: 1.5,
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        transition: "all 0.3s ease",

                                        "&:hover": {
                                            transform: "translateY(-5px)",
                                            borderColor: accent,
                                            bgcolor: soft,

                                            boxShadow: mode
                                                ? "0 10px 25px rgba(39,63,52,0.08)"
                                                : "0 10px 25px rgba(0,0,0,0.3)"
                                        },

                                        "&:hover img": {
                                            transform: "scale(1.1)"
                                        }
                                    }}
                                >

                                    <Box
                                        sx={{
                                            position: "relative",
                                            width: "100%",
                                            height: { xs: 110, md: 135 },
                                            mb: 1,
                                            overflow: "hidden"
                                        }}
                                    >

                                        {categoryProducts[0]?.thumbnail && (

                                            <Image
                                                src={categoryProducts[0].thumbnail}
                                                alt={val.name}
                                                fill
                                                sizes="(max-width: 600px) 50vw, 180px"
                                                style={{
                                                    objectFit: "contain",
                                                    transition: "transform 0.4s ease"
                                                }}
                                            />

                                        )}

                                    </Box>

                                    <Typography
                                        component="h3"
                                        sx={{
                                            color: green,
                                            fontSize: { xs: 13, md: 14 },
                                            fontWeight: 600,
                                            lineHeight: 1.5,
                                            minHeight: 42,
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center"
                                        }}
                                    >
                                        {val.name}
                                    </Typography>

                                    <Typography
                                        sx={{
                                            color: muted,
                                            fontSize: 11,
                                            mt: 0.5,
                                            mb: 1
                                        }}
                                    >
                                        {products?.products
                                            ? `${categoryProducts.length} Products`
                                            : "Loading..."}
                                    </Typography>

                                </Box>
                            )
                        })}

                    </Box>

                </Box>


                <Box sx={{ mb: { xs: 5, md: 7 } }}>

                    <Typography
                        component="h2"
                        sx={{
                            fontFamily: "Georgia, serif",
                            fontSize: { xs: 28, md: 36 },
                            fontWeight: 500,
                            color: green
                        }}
                    >
                        Featured Categories
                    </Typography>

                    <Typography
                        sx={{
                            color: muted,
                            fontSize: 14,
                            mt: 1,
                            mb: 3
                        }}
                    >
                        Discover a few of our favorite collections.
                    </Typography>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "1fr",
                                md: "repeat(3, minmax(0, 1fr))"
                            },
                            gap: 2.5
                        }}
                    >

                        {featured.map((val) => {

                            const category = data?.find(
                                item => item.slug === val.slug
                            )

                            if (!category) return null

                            return (

                                <Box
                                    key={val.slug}
                                    component={Link}
                                    href={'/categories/' + val.slug}
                                    sx={{
                                        position: "relative",
                                        overflow: "hidden",
                                        height: { xs: 240, md: 280 },
                                        borderRadius: "18px",
                                        bgcolor: soft,
                                        textDecoration: "none",
                                        border: `1px solid ${border}`,
                                        transition: "all 0.3s ease",

                                        "&:hover": {
                                            transform: "translateY(-5px)"
                                        },

                                        "&:hover .featured-image": {
                                            transform: "scale(1.06)"
                                        },

                                        "&:hover .featured-arrow": {
                                            bgcolor: accent,
                                            color: "#111A15"
                                        }
                                    }}
                                >

                                    <Box
                                        className="featured-image"
                                        sx={{
                                            position: "absolute",
                                            inset: 0,
                                            backgroundImage: `url('${val.image}')`,
                                            backgroundSize: "cover",
                                            backgroundPosition: "center",
                                            transition: "transform 0.6s ease"
                                        }}
                                    />

                                    <Box
                                        sx={{
                                            position: "absolute",
                                            inset: 0,
                                            background: `
                                                linear-gradient(
                                                    180deg,
                                                    rgba(17,26,21,0.02) 15%,
                                                    rgba(17,26,21,0.35) 55%,
                                                    rgba(17,26,21,0.95) 100%
                                                )
                                            `
                                        }}
                                    />

                                    <Box
                                        sx={{
                                            position: "absolute",
                                            bottom: 0,
                                            left: 0,
                                            right: 0,
                                            p: 2.5,
                                            display: "flex",
                                            justifyContent: "space-between",
                                            alignItems: "center",
                                            gap: 2
                                        }}
                                    >

                                        <Box>

                                            <Typography
                                                component="h3"
                                                sx={{
                                                    color: "#F7F5EF",
                                                    fontSize: 22,
                                                    fontWeight: 500
                                                }}
                                            >
                                                {category.name}
                                            </Typography>

                                            <Typography
                                                sx={{
                                                    color: "#E4EAD0",
                                                    fontSize: 12,
                                                    mt: 0.7
                                                }}
                                            >
                                                {val.description}
                                            </Typography>

                                        </Box>

                                        <Box
                                            className="featured-arrow"
                                            sx={{
                                                width: 38,
                                                height: 38,
                                                flexShrink: 0,
                                                bgcolor: "#F7F5EF",
                                                color: "#273F34",
                                                borderRadius: "50%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                transition: "all 0.3s ease"
                                            }}
                                        >
                                            <ArrowForwardIcon
                                                sx={{ fontSize: 19 }}
                                            />
                                        </Box>

                                    </Box>

                                </Box>

                            )
                        })}

                    </Box>

                </Box>

                <Box
                    sx={{
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "22px",
                        background: mode
                            ? "linear-gradient(120deg, #40543C, #273F34, #192C22)"
                            : "linear-gradient(120deg, #26382E, #18231D, #111A15)",

                        border: `1px solid ${border}`,
                        textAlign: "center",
                        px: 3,
                        py: { xs: 5, md: 6 },
                        mb: 4
                    }}
                >

                    <Box
                        sx={{
                            position: "absolute",
                            width: 350,
                            height: 350,
                            border: "1px solid rgba(228,234,208,0.12)",
                            borderRadius: "50%",
                            top: -180,
                            left: -90,
                            pointerEvents: "none"
                        }}
                    />

                    <Box
                        sx={{
                            position: "absolute",
                            width: 300,
                            height: 300,
                            border: "1px solid rgba(214,185,110,0.15)",
                            borderRadius: "50%",
                            bottom: -150,
                            right: -70,
                            pointerEvents: "none"
                        }}
                    />

                    <Box sx={{ position: "relative", zIndex: 1 }}>

                        <Typography
                            sx={{
                                color: "#D6B96E",
                                fontSize: 11,
                                letterSpacing: 4,
                                fontWeight: 600,
                                mb: 2
                            }}
                        >
                            DISCOVER MORE
                        </Typography>

                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: { xs: 28, md: 42 },
                                fontWeight: 500,
                                color: "#F7F5EF"
                            }}
                        >
                            Find Your Favorite Category
                        </Typography>

                        <Typography
                            sx={{
                                color: "#B8C5B8",
                                fontSize: 14,
                                mt: 2,
                                lineHeight: 1.8
                            }}
                        >
                            From daily essentials to special treasures,
                            everything is in its place.
                        </Typography>

                        <Button
                            component={Link}
                            href="/shop"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                mt: 3,
                                bgcolor: "#F7F5EF",
                                color: "#273F34",
                                borderRadius: "30px",
                                px: 3.5,
                                py: 1.4,
                                textTransform: "none",
                                fontSize: 13,
                                fontWeight: 600,
                                transition: "all 0.3s ease",

                                "&:hover": {
                                    bgcolor: "#D6B96E",
                                    transform: "translateY(-2px)"
                                }
                            }}
                        >
                            Browse All Products
                        </Button>

                    </Box>

                </Box>

            </Container>

        </Box>
    )
}
