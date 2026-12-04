'use client'
import React, { useContext } from 'react'
import shopContext from '../context/fetchContext'
import Cart from '../component/cart'
import { WishlistContext } from '../context/wishlistContext'
import useFetch from '../component/useFetch'
import { ThemeContext } from '../context/ThemeContext'
import Link from 'next/link'

import {
    Box,
    Container,
    Typography,
    Breadcrumbs,
    Button,
    Chip,
    CircularProgress
} from '@mui/material'

import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'

export default function page() {

    const { wishlist, setWishlist } = useContext(WishlistContext)
    const data = useFetch('https://dummyjson.com/products?limit=0')

    const favProducts = data && data.products.filter(val =>
        wishlist.includes(val.id)
    )

    const { mode } = useContext(ThemeContext)
    const green = mode ? "#273F34" : "#C9D3A8"
    const background = mode ? "#F7F5EF" : "#111A15"
    const surface = mode ? "#FFFFFF" : "#18231D"
    const muted = mode ? "#667A6B" : "#97A89B"
    const border = mode ? "#E3E6DC" : "#2B3C32"
    const soft = mode ? "#EDEFE6" : "#1E2C24"
    const accent = mode ? "#8A7548" : "#D6B96E"

    return (

        <Box
            component="main"
            sx={{
                minHeight: "80vh",
                bgcolor: background,
                color: green,
                py: { xs: 3, md: 4 },
                transition: "background-color 0.3s ease"
            }}
        >

            <Container maxWidth="xl">

                <Breadcrumbs
                    separator="/"
                    sx={{
                        mb: 3,
                        color: muted,
                        fontSize: 13,

                        "& a": {
                            color: muted,
                            textDecoration: "none",

                            "&:hover": {
                                color: green
                            }
                        }
                    }}
                >
                    <Link href="/">Home</Link>

                    <Typography
                        sx={{
                            fontSize: 13,
                            color: green
                        }}
                    >
                        Wishlist
                    </Typography>

                </Breadcrumbs>

                <Box
                    sx={{
                        position: "relative",
                        overflow: "hidden",
                        borderRadius: "20px",
                        border: `1px solid ${border}`,

                        background: mode
                            ? "linear-gradient(120deg, #E5EADB, #F3F3E9)"
                            : "linear-gradient(120deg, #223429, #17231C)",

                        px: { xs: 3, md: 6 },
                        py: { xs: 4, md: 5 },
                        mb: 4
                    }}
                >

                    <Box
                        sx={{
                            position: "absolute",
                            width: 320,
                            height: 320,
                            right: -50,
                            top: -75,
                            borderRadius: "50%",
                            border: `1px solid ${green}`,
                            opacity: 0.1,
                            pointerEvents: "none"
                        }}
                    />

                    <Box
                        sx={{
                            position: "absolute",
                            width: 240,
                            height: 240,
                            right: -10,
                            top: -35,
                            borderRadius: "50%",
                            border: `1px solid ${green}`,
                            opacity: 0.1,
                            pointerEvents: "none"
                        }}
                    />

                    <FavoriteBorderIcon
                        sx={{
                            position: "absolute",
                            right: { xs: -20, md: 90 },
                            top: "50%",
                            transform: "translateY(-50%) rotate(-12deg)",
                            fontSize: { xs: 140, md: 190 },
                            color: green,
                            opacity: 0.12,
                            pointerEvents: "none"
                        }}
                    />

                    <Box
                        sx={{
                            position: "relative",
                            zIndex: 1
                        }}
                    >

                        <Typography
                            sx={{
                                fontSize: 10,
                                letterSpacing: 3.5,
                                fontWeight: 600,
                                color: accent,
                                mb: 1.5
                            }}
                        >
                            SAVE WHAT YOU LOVE
                        </Typography>

                        <Typography
                            component="h1"
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: { xs: 36, md: 52 },
                                fontWeight: 500,
                                lineHeight: 1.2,
                                color: green
                            }}
                        >
                            My Wishlist
                        </Typography>

                        <Typography
                            sx={{
                                color: muted,
                                fontSize: 14,
                                lineHeight: 1.8,
                                mt: 1.5,
                                maxWidth: 450
                            }}
                        >
                            A curated collection of your favorite finds.
                            Keep the things you love close.
                        </Typography>

                        <Chip
                            icon={<FavoriteBorderIcon />}
                            label={`${wishlist.length} Saved Items`}
                            sx={{
                                mt: 2.5,
                                bgcolor: surface,
                                color: green,
                                border: `1px solid ${border}`,
                                fontSize: 12,
                                px: 0.5,

                                "& .MuiChip-icon": {
                                    color: accent,
                                    fontSize: 16
                                }
                            }}
                        />

                    </Box>

                </Box>

                <Box
                    sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        flexWrap: "wrap",
                        gap: 2,
                        mb: 3,
                        pb: 2,
                        borderBottom: `1px solid ${border}`
                    }}
                >

                    <Box>

                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: { xs: 23, md: 28 },
                                color: green
                            }}
                        >
                            Your Favorites
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 12,
                                color: muted,
                                mt: 0.5
                            }}
                        >
                            {wishlist.length} items saved for later
                        </Typography>

                    </Box>

                    <Button
                        component={Link}
                        href="/shop"
                        endIcon={<ArrowForwardIcon />}
                        sx={{
                            color: green,
                            textTransform: "none",
                            fontSize: 13,
                            borderRadius: "30px",
                            px: 2,

                            "&:hover": {
                                bgcolor: soft,
                                color: accent
                            }
                        }}
                    >
                        Continue Shopping
                    </Button>

                </Box>

                {!data && wishlist.length > 0 && (

                    <Box
                        sx={{
                            minHeight: 300,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexDirection: "column",
                            gap: 2
                        }}
                    >

                        <CircularProgress
                            size={30}
                            thickness={2.5}
                            sx={{ color: green }}
                        />

                        <Typography
                            sx={{
                                color: muted,
                                fontSize: 13
                            }}
                        >
                            Loading your favorites...
                        </Typography>

                    </Box>

                )}

                {wishlist.length === 0 && (

                    <Box
                        sx={{
                            minHeight: 350,
                            bgcolor: surface,
                            border: `1px dashed ${border}`,
                            borderRadius: "20px",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            px: 3,
                            py: 6
                        }}
                    >

                        <Box
                            sx={{
                                width: 100,
                                height: 100,
                                bgcolor: soft,
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                position: "relative",
                                mb: 4,

                                "&::after": {
                                    content: '""',
                                    position: "absolute",
                                    inset: -9,
                                    borderRadius: "50%",
                                    border: `1px solid ${border}`
                                }
                            }}
                        >

                            <FavoriteBorderIcon
                                sx={{
                                    color: accent,
                                    fontSize: 42
                                }}
                            />

                        </Box>

                        <Typography
                            component="h2"
                            sx={{
                                fontFamily: "Georgia, serif",
                                fontSize: { xs: 25, md: 32 },
                                color: green,
                                fontWeight: 500
                            }}
                        >
                            Your wishlist is empty
                        </Typography>

                        <Typography
                            sx={{
                                color: muted,
                                fontSize: 14,
                                lineHeight: 1.9,
                                maxWidth: 370,
                                mt: 1.5,
                                mb: 3
                            }}
                        >
                            Discover something you love and save it here.
                            Your next favorite is waiting for you.
                        </Typography>

                        <Button
                            component={Link}
                            href="/shop"
                            endIcon={<ArrowForwardIcon />}
                            sx={{
                                bgcolor: green,
                                color: mode ? "#FFFFFF" : "#111A15",
                                textTransform: "none",
                                borderRadius: "30px",
                                px: 4,
                                py: 1.4,
                                fontSize: 13,
                                fontWeight: 600,
                                transition: "all 0.25s ease",

                                "&:hover": {
                                    bgcolor: mode ? "#405C4B" : "#E4EAD0",
                                    transform: "translateY(-3px)"
                                }
                            }}
                        >
                            Explore Products
                        </Button>

                    </Box>

                )}

                <Box
                    sx={{
                        display: "grid",

                        gridTemplateColumns: {
                            xs: "repeat(1, minmax(0, 1fr))",
                            sm: "repeat(2, minmax(0, 1fr))",
                            md: "repeat(3, minmax(0, 1fr))",
                            lg: "repeat(4, minmax(0, 1fr))",
                            xl: "repeat(5, minmax(0, 1fr))"
                        },

                        gap: { xs: 2, md: 2.5 },
                        alignItems: "stretch"
                    }}
                >

                    {favProducts && favProducts.map((val) => {
                        return (
                            <shopContext.Provider key={val.id} value={val}>
                                <Cart />
                            </shopContext.Provider>
                        )
                    })}

                </Box>

            </Container>

        </Box>

    )
}