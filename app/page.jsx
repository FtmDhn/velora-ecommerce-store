'use client'
import React, { useContext, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import useFetch from './(static-pages)/component/useFetch'
import Cart from './(static-pages)/component/cart'
import shopContext from './(static-pages)/context/fetchContext'
import { ThemeContext } from './(static-pages)/context/ThemeContext'
import {
    Box,
    Container,
    Typography,
    Button,
    IconButton,
    Stack
} from '@mui/material'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft'
import KeyboardArrowRightIcon from '@mui/icons-material/KeyboardArrowRight'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined'

export default function Home() {

    const { mode } = useContext(ThemeContext)

    const data = useFetch(
        'https://dummyjson.com/products?limit=0'
    )

    const products = data?.products || []
    const [slide, setSlide] = useState(0)
    const [featuredPage, setFeaturedPage] = useState(0)
    const green = mode ? "#273F34" : "#E4EAD0"
    const background = mode ? "#F7F5EF" : "#111A15"
    const surface = mode ? "#FFFFFF" : "#18231D"
    const muted = mode ? "#667A6B" : "#97A89B"
    const border = mode ? "#E3E6DC" : "#2B3C32"
    const soft = mode ? "#EDEFE6" : "#1E2C24"
    const accent = mode ? "#8A7548" : "#D6B96E"

    const slides = [
        {
            subtitle: "NEW SEASON",
            title: "Objects made to be lived with.",
            description:
                "A curated selection of everyday essentials, chosen for quality, style and modern living.",
            category: null
        },
        {
            subtitle: "EVERYDAY BEAUTY",
            title: "Make every moment beautiful.",
            description:
                "Discover beauty essentials and little luxuries for your everyday routine.",
            category: "fragrances"
        },
        {
            subtitle: "INSPIRED LIVING",
            title: "Create a space you love.",
            description:
                "Explore timeless furniture and thoughtful essentials for your home.",
            category: "furniture"
        }
    ]

    const currentSlide = slides[slide]

    const slideProduct = products.find(
        item => item.category === currentSlide.category
    )

    const categories = [
        { name: "Beauty", slug: "beauty" },
        { name: "Fashion", slug: "womens-dresses" },
        { name: "Electronics", slug: "mobile-accessories" },
        { name: "Home & Living", slug: "furniture" },
        { name: "Sports", slug: "sports-accessories" },
        { name: "Grocery", slug: "groceries" }
    ]

    const featuredCategories = [
        "beauty",
        "furniture",
        "fragrances",
        "groceries",
        "womens-bags",
        "smartphones",
        "home-decoration",
        "sports-accessories"
    ]

    const featuredProducts = featuredCategories.map(category => {
        return products.find(item => item.category === category)
    }).filter(Boolean)

    const featuredPerPage = 4

    const totalFeaturedPages = Math.ceil(
        featuredProducts.length / featuredPerPage
    )

    const visibleProducts = featuredProducts.slice(
        featuredPage * featuredPerPage,
        (featuredPage + 1) * featuredPerPage
    )

    const electronicProduct = products.find(
        item => item.category === "mobile-accessories"
    )

    const offerProduct = products.find(
        item => item.category === "womens-bags"
    )

    const features = [
        {
            icon: <LocalShippingOutlinedIcon />,
            title: "Shipping Information",
            description: "Delivery details for every product"
        },
        {
            icon: <ShoppingCartOutlinedIcon />,
            title: "Easy Shopping",
            description: "Discover and compare products"
        },
        {
            icon: <FavoriteBorderIcon />,
            title: "Thoughtful Selection",
            description: "Curated for everyday life"
        },
        {
            icon: <AccountCircleOutlinedIcon />,
            title: "Get in Touch",
            description: "We're happy to hear from you"
        }
    ]

    const primaryButton = {
        bgcolor: green,
        color: mode ? "#FFFFFF" : "#111A15",
        borderRadius: "30px",
        px: 3.5,
        py: 1.4,
        fontSize: 13,
        fontWeight: 600,
        textTransform: "none",
        boxShadow: "none",
        transition: "all 0.3s ease",

        "&:hover": {
            bgcolor: mode ? "#405C4B" : "#D6B96E",
            transform: "translateY(-2px)"
        }
    }

    const outlineButton = {
        color: green,
        border: `1px solid ${green}`,
        borderRadius: "30px",
        px: 3.5,
        py: 1.4,
        fontSize: 13,
        fontWeight: 500,
        textTransform: "none",

        "&:hover": {
            bgcolor: soft,
            borderColor: accent
        }
    }

    const sectionTitle = {
        fontFamily: "Georgia, serif",
        fontSize: { xs: 27, md: 36 },
        fontWeight: 500,
        color: green,
        lineHeight: 1.3
    }

    const arrowStyle = {
        width: 38,
        height: 38,
        bgcolor: surface,
        color: green,
        border: `1px solid ${border}`,
        transition: "all 0.3s ease",

        "&:hover": {
            bgcolor: green,
            color: mode ? "#FFFFFF" : "#111A15"
        },

        "&.Mui-disabled": {
            opacity: 0.4,
            color: muted
        }
    }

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
                        minHeight: { xs: 470, sm: 420, md: 480 },
                        borderRadius: "24px",
                        border: `1px solid ${border}`,
                        bgcolor: soft,

                        backgroundImage: slide === 0
                            ? mode
                                ? "linear-gradient(90deg, #F0EBE1 0%, rgba(240,235,225,0.88) 30%, rgba(240,235,225,0) 75%), url('/home/hero.png')"
                                : "linear-gradient(90deg, #111A15 0%, rgba(17,26,21,0.92) 30%, rgba(17,26,21,0.15) 100%), url('/home/hero.jpg')"
                            : mode
                                ? "linear-gradient(120deg, #F7F5EF, #E2E5D5)"
                                : "linear-gradient(120deg, #111A15, #26382E)",

                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        display: "flex",
                        alignItems: "center",
                        px: { xs: 4, sm: 7, md: 10 },
                        py: 7
                    }}
                >

                    {slide !== 0 && slideProduct?.images?.length > 0 && (

                        <Box
                            sx={{
                                position: "absolute",
                                right: { xs: "-5%", md: "5%" },
                                bottom: 0,
                                width: { xs: "55%", md: "45%" },
                                height: "95%",
                                opacity: { xs: 0.18, md: 1 },
                                pointerEvents: "none"
                            }}
                        >
                            <Image
                                src={slideProduct.images[0]}
                                alt={slideProduct.title}
                                fill
                                quality={100}
                                sizes="(max-width: 900px) 55vw, 900px"
                                style={{
                                    objectFit: "contain"
                                }}
                            />
                        </Box>

                    )}

                    <Box
                        sx={{
                            position: "relative",
                            zIndex: 2,
                            maxWidth: 560,
                            width: { xs: "100%", md: "50%" }
                        }}
                    >

                        <Typography
                            sx={{
                                color: accent,
                                fontSize: 12,
                                fontWeight: 600,
                                letterSpacing: 4,
                                mb: 2
                            }}
                        >
                            {currentSlide.subtitle}
                        </Typography>

                        <Typography
                            component="h1"
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: {
                                    xs: 38,
                                    sm: 48,
                                    md: 62,
                                    lg: 70
                                },
                                fontWeight: 500,
                                lineHeight: 1.08,
                                color: green
                            }}
                        >
                            {currentSlide.title}
                        </Typography>

                        <Typography
                            sx={{
                                color: muted,
                                fontSize: { xs: 14, md: 16 },
                                lineHeight: 1.9,
                                maxWidth: 430,
                                mt: 2.5
                            }}
                        >
                            {currentSlide.description}
                        </Typography>

                        <Stack
                            direction={{
                                xs: "column",
                                sm: "row"
                            }}
                            spacing={1.5}
                            sx={{
                                mt: 3.5,
                                alignItems: {
                                    xs: "flex-start",
                                    sm: "center"
                                }
                            }}
                        >

                            <Button
                                component={Link}
                                href="/shop"
                                endIcon={<ArrowForwardIcon />}
                                sx={primaryButton}
                            >
                                Shop Now
                            </Button>

                            <Button
                                component={Link}
                                href="/categories"
                                sx={outlineButton}
                            >
                                Explore Categories
                            </Button>

                        </Stack>

                        <Stack
                            direction="row"
                            spacing={1}
                            sx={{
                                alignItems: "center",
                                mt: 4
                            }}
                        >
                            <FavoriteBorderIcon
                                sx={{
                                    color: accent,
                                    fontSize: 19
                                }}
                            />

                            <Typography
                                sx={{
                                    color: muted,
                                    fontSize: 12
                                }}
                            >
                                Thoughtfully selected for everyday living.
                            </Typography>

                        </Stack>

                    </Box>

                    <IconButton
                        aria-label="Previous slide"
                        onClick={() => setSlide(
                            (slide + slides.length - 1) % slides.length
                        )}
                        sx={{
                            ...arrowStyle,
                            position: "absolute",
                            left: { xs: 5, md: 16 },
                            top: "50%",
                            transform: "translateY(-50%)",
                            zIndex: 3,
                            display: { xs: "none", sm: "inline-flex" }
                        }}
                    >
                        <KeyboardArrowLeftIcon />
                    </IconButton>

                    <IconButton
                        aria-label="Next slide"
                        onClick={() => setSlide(
                            (slide + 1) % slides.length
                        )}
                        sx={{
                            ...arrowStyle,
                            position: "absolute",
                            right: { xs: 5, md: 16 },
                            top: "50%",
                            transform: "translateY(-50%)",
                            zIndex: 3,
                            display: { xs: "none", sm: "inline-flex" }
                        }}
                    >
                        <KeyboardArrowRightIcon />
                    </IconButton>

                    <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                            position: "absolute",
                            bottom: 18,
                            left: "50%",
                            transform: "translateX(-50%)",
                            zIndex: 3
                        }}
                    >
                        {slides.map((item, i) => (

                            <Box
                                key={i}
                                component="button"
                                type="button"
                                aria-label={`Go to slide ${i + 1}`}
                                aria-pressed={slide === i}
                                onClick={() => setSlide(i)}
                                sx={{
                                    width: 12,
                                    height: 12,
                                    p: 0,
                                    cursor: "pointer",
                                    borderRadius: "50%",
                                    border: `1px solid ${green}`,
                                    bgcolor: slide === i
                                        ? green
                                        : "transparent",
                                    transition: "all 0.3s ease"
                                }}
                            />

                        ))}
                    </Stack>

                </Box>

                <Box
                    component="section"
                    sx={{
                        mt: { xs: 4, md: 5 },
                        mb: { xs: 5, md: 7 }
                    }}
                >

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            flexWrap: "wrap",
                            gap: 1,
                            mb: 3
                        }}
                    >

                        <Typography
                            component="h2"
                            sx={sectionTitle}
                        >
                            Shop by Category
                        </Typography>

                        <Button
                            component={Link}
                            href="/categories"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                color: green,
                                fontSize: 12,
                                textTransform: "none",

                                "&:hover": {
                                    color: accent
                                }
                            }}
                        >
                            View all categories
                        </Button>

                    </Box>

                    <Box
                        sx={{
                            display: "grid",
                            gridTemplateColumns: {
                                xs: "repeat(2, minmax(0, 1fr))",
                                sm: "repeat(3, minmax(0, 1fr))",
                                lg: "repeat(6, minmax(0, 1fr))"
                            },
                            gap: 2
                        }}
                    >

                        {categories.map((val) => {

                            const categoryProduct = products.find(
                                item => item.category === val.slug
                            )

                            return (

                                <Box
                                    key={val.slug}
                                    component={Link}
                                    href={'/categories/' + val.slug}
                                    sx={{
                                        display: "block",
                                        overflow: "hidden",
                                        borderRadius: "15px",
                                        border: `1px solid ${border}`,
                                        bgcolor: surface,
                                        textDecoration: "none",
                                        transition: "all 0.3s ease",

                                        "&:hover": {
                                            transform: "translateY(-5px)",
                                            borderColor: accent,
                                            boxShadow: mode
                                                ? "0 10px 25px rgba(39,63,52,0.08)"
                                                : "0 10px 25px rgba(0,0,0,0.3)"
                                        },

                                        "&:hover img": {
                                            transform: "scale(1.08)"
                                        }
                                    }}
                                >

                                    <Box
                                        sx={{
                                            position: "relative",
                                            height: {
                                                xs: 130,
                                                md: 155
                                            },
                                            bgcolor: soft,
                                            overflow: "hidden"
                                        }}
                                    >

                                        {categoryProduct?.thumbnail && (

                                            <Image
                                                src={categoryProduct.thumbnail}
                                                alt={val.name}
                                                fill
                                                sizes="(max-width: 600px) 50vw, 220px"
                                                style={{
                                                    objectFit: "contain",
                                                    padding: "10px",
                                                    transition: "transform 0.4s ease"
                                                }}
                                            />

                                        )}

                                    </Box>

                                    <Box
                                        sx={{
                                            display: "flex",
                                            justifyContent: "center",
                                            alignItems: "center",
                                            gap: 1,
                                            py: 1.8,
                                            px: 1,
                                            bgcolor: surface
                                        }}
                                    >

                                        <Typography
                                            sx={{
                                                color: green,
                                                fontSize: 13,
                                                fontWeight: 600
                                            }}
                                        >
                                            {val.name}
                                        </Typography>

                                        <ArrowForwardIcon
                                            sx={{
                                                color: muted,
                                                fontSize: 14
                                            }}
                                        />

                                    </Box>
                                </Box>
                            )
                        })}

                    </Box>

                </Box>

                <Box
                    component="section"
                    sx={{
                        mb: { xs: 5, md: 7 }
                    }}
                >

                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: 2,
                            mb: 3
                        }}
                    >

                        <Typography
                            component="h2"
                            sx={sectionTitle}
                        >
                            Featured Products
                        </Typography>

                        <Stack
                            direction="row"
                            spacing={1}
                        >

                            <IconButton
                                aria-label="Previous products"
                                disabled={featuredPage === 0}
                                onClick={() => setFeaturedPage(
                                    featuredPage - 1
                                )}
                                sx={arrowStyle}
                            >
                                <KeyboardArrowLeftIcon />
                            </IconButton>

                            <IconButton
                                aria-label="Next products"
                                disabled={
                                    featuredPage + 1 >= totalFeaturedPages
                                }
                                onClick={() => setFeaturedPage(
                                    featuredPage + 1
                                )}
                                sx={arrowStyle}
                            >
                                <KeyboardArrowRightIcon />
                            </IconButton>

                        </Stack>

                    </Box>

                    <Box
                        sx={{
                            display: "grid",

                            gridTemplateColumns: {
                                xs: "repeat(1, minmax(0, 1fr))",
                                sm: "repeat(2, minmax(0, 1fr))",
                                lg: "repeat(4, minmax(0, 1fr))"
                            },

                            gap: 2.5,

                            "& > .MuiCard-root": {
                                maxWidth: "none"
                            }
                        }}
                    >

                        {visibleProducts.map((val) => {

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

                <Box
                    sx={{
                        display: "grid",
                        gridTemplateColumns: {
                            xs: "1fr",
                            md: "1.2fr 1fr"
                        },
                        gap: 2.5,
                        mb: 5
                    }}
                >
                    <Box
                        sx={{
                            position: "relative",
                            overflow: "hidden",
                            minHeight: 230,
                            borderRadius: "18px",
                            background: mode
                                ? "linear-gradient(120deg, #35482B, #192C22)"
                                : "linear-gradient(120deg, #26382E, #111A15)",
                            border: `1px solid ${border}`,
                            display: "flex",
                            alignItems: "center",
                            p: { xs: 3, md: 4 }
                        }}
                    >

                        {offerProduct?.images?.length > 0 && (

                            <Box
                                sx={{
                                    position: "absolute",
                                    right: 0,
                                    bottom: 0,
                                    width: "48%",
                                    height: "100%"
                                }}
                            >

                                <Image
                                    src={offerProduct.images[0]}
                                    alt={offerProduct.title}
                                    fill
                                    quality={100}
                                    sizes="(max-width: 900px) 50vw, 400px"
                                    style={{
                                        objectFit: "contain"
                                    }}
                                />

                            </Box>

                        )}

                        <Box
                            sx={{
                                position: "relative",
                                zIndex: 1,
                                width: "60%"
                            }}
                        >

                            <Typography
                                sx={{
                                    color: "#D6B96E",
                                    fontSize: 10,
                                    fontWeight: 600,
                                    letterSpacing: 3,
                                    mb: 1
                                }}
                            >
                                DISCOVER MORE
                            </Typography>

                            <Typography
                                component="h2"
                                sx={{
                                    fontFamily: "Georgia, serif",
                                    fontSize: { xs: 29, md: 38 },
                                    color: "#F7F5EF",
                                    lineHeight: 1.2
                                }}
                            >
                                Season Offers
                            </Typography>

                            <Typography
                                sx={{
                                    color: "#D5DED0",
                                    fontSize: 13,
                                    mt: 1.5,
                                    mb: 2
                                }}
                            >
                                Discover special prices on selected items.
                            </Typography>

                            <Button
                                component={Link}
                                href="/shop"
                                endIcon={<ArrowForwardIcon />}
                                sx={{
                                    ...primaryButton,
                                    bgcolor: "#F7F5EF",
                                    color: "#273F34",
                                    px: 2.5,
                                    py: 1,

                                    "&:hover": {
                                        bgcolor: "#D6B96E"
                                    }
                                }}
                            >
                                Browse Products
                            </Button>

                        </Box>

                    </Box>

                    <Box
                        sx={{
                            position: "relative",
                            overflow: "hidden",
                            minHeight: 230,
                            borderRadius: "18px",
                            bgcolor: soft,
                            border: `1px solid ${border}`,
                            display: "flex",
                            alignItems: "center",
                            p: { xs: 3, md: 4 }
                        }}
                    >

                        {electronicProduct?.thumbnail && (

                            <Box
                                sx={{
                                    position: "absolute",
                                    right: 0,
                                    bottom: 0,
                                    width: "48%",
                                    height: "100%"
                                }}
                            >

                                <Image
                                    src={electronicProduct.thumbnail}
                                    alt={electronicProduct.title}
                                    fill
                                    sizes="300px"
                                    style={{
                                        objectFit: "contain"
                                    }}
                                />

                            </Box>

                        )}

                        <Box
                            sx={{
                                position: "relative",
                                zIndex: 1,
                                width: "60%"
                            }}
                        >

                            <Typography
                                component="h2"
                                sx={{
                                    fontFamily: "Georgia, serif",
                                    fontSize: { xs: 29, md: 36 },
                                    lineHeight: 1.2,
                                    color: green
                                }}
                            >
                                Everyday Tech
                            </Typography>

                            <Typography
                                sx={{
                                    color: muted,
                                    fontSize: 13,
                                    lineHeight: 1.8,
                                    mt: 1.5,
                                    mb: 2
                                }}
                            >
                                Discover accessories designed for
                                modern living.
                            </Typography>

                            <Button
                                component={Link}
                                href="/categories/mobile-accessories"
                                endIcon={<ArrowForwardIcon />}
                                sx={{
                                    ...outlineButton,
                                    px: 2.5,
                                    py: 1
                                }}
                            >
                                Explore More
                            </Button>

                        </Box>

                    </Box>

                </Box>

                <Box
                    sx={{
                        display: "grid",

                        gridTemplateColumns: {
                            xs: "repeat(2, minmax(0, 1fr))",
                            lg: "repeat(4, minmax(0, 1fr))"
                        },

                        gap: 3,
                        py: 3,
                        mb: 3,
                        borderTop: `1px solid ${border}`,
                        borderBottom: `1px solid ${border}`
                    }}
                >

                    {features.map((val) => (

                        <Stack
                            key={val.title}
                            direction={{
                                xs: "column",
                                sm: "row"
                            }}
                            spacing={1.5}
                            sx={{
                                alignItems: "center",
                                justifyContent: "center",
                                textAlign: {
                                    xs: "center",
                                    sm: "left"
                                }
                            }}
                        >

                            <Box
                                sx={{
                                    color: green,
                                    display: "flex",

                                    "& .MuiSvgIcon-root": {
                                        fontSize: 30
                                    }
                                }}
                            >
                                {val.icon}
                            </Box>

                            <Box>

                                <Typography
                                    sx={{
                                        color: green,
                                        fontSize: 13,
                                        fontWeight: 600
                                    }}
                                >
                                    {val.title}
                                </Typography>

                                <Typography
                                    sx={{
                                        color: muted,
                                        fontSize: 11,
                                        mt: 0.5
                                    }}
                                >
                                    {val.description}
                                </Typography>

                            </Box>

                        </Stack>

                    ))}

                </Box>

            </Container>

        </Box>
    )
}
