"use client"
import React, { useContext, useState } from "react"
import { WishlistContext } from "../../(static-pages)/context/wishlistContext"
import { ThemeContext } from "../../(static-pages)/context/ThemeContext"
import useFetch from "../../(static-pages)/component/useFetch"
import { useParams } from "next/navigation"
import useBasket from "../../(static-pages)/store/store"
import Image from "next/image"
import Link from "next/link"
import FavoriteIcon from "@mui/icons-material/Favorite"

import {
    Box,
    Container,
    Typography,
    Stack,
    Grid,
    Rating,
    Chip,
    Button,
    IconButton,
    Divider,
    Breadcrumbs,
    Tabs,
    Tab,
    CircularProgress,
} from "@mui/material";

import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined"
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined"

export default function PageCart() {

    const params = useParams()

    const data = useFetch("https://dummyjson.com/products/" + params.slug)

    const { mode } = useContext(ThemeContext)

    const { wishlist, setWishlist } = useContext(WishlistContext)

    const isFavorite = wishlist.includes(data?.id)

    const addFav = () => {
        if (isFavorite) {
            setWishlist(prev => prev.filter(val => val !== data.id))
        } else {
            setWishlist(prev => [...prev, data.id])
        }
    }

    const [activeImage, setActiveImage] = useState(0)
    const [quantity, setQuantity] = useState(1)
    const [tab, setTab] = useState(0)

    const addPro = useBasket(state => state.addPro)

    const green = mode ? "#273F34" : "#C9D3A8"
    const background = mode ? "#F7F5EF" : "#202D26"
    const surface = mode ? "#FFFFFF" : "#26382E"
    const text = mode ? "#273F34" : "#F7F5EF"
    const muted = mode ? "#667A6B" : "#B8C5B8"
    const border = mode ? "#E3E6DC" : "#405348"
    const imageBg = mode ? "#EDEFE6" : "#304438"

    if (!data || !data.id) {
        return (
            <Box
                sx={{
                    bgcolor: background,
                    minHeight: "60vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                }}
            >
                <CircularProgress sx={{ color: green }} />
            </Box>
        );
    }

    return (
        <Box
            sx={{
                bgcolor: background,
                color: text,
                minHeight: "80vh",
                py: { xs: 3, md: 5 },
                transition: "background-color 0.3s ease",
            }}
        >
            <Container maxWidth="lg">


                <Breadcrumbs
                    separator="/"
                    sx={{
                        mb: 4,
                        color: muted,
                        fontSize: 13,
                    }}
                >
                    <Link href="/" style={{ color: muted }}>
                        Home
                    </Link>

                    <Link href="/shop" style={{ color: muted }}>
                        Shop
                    </Link>

                    <Typography sx={{ fontSize: 13, color: muted }}>
                        {data.category}
                    </Typography>

                    <Typography sx={{ fontSize: 13, color: text }}>
                        {data.title}
                    </Typography>
                </Breadcrumbs>


                <Grid container spacing={{ xs: 3, md: 6 }}>


                    <Grid size={{ xs: 12, md: 6 }}>

                        <Box
                            sx={{
                                position: "relative",
                                height: { xs: 320, md: 470 },
                                bgcolor: imageBg,
                                borderRadius: "20px",
                                overflow: "hidden",
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                            }}
                        >

                            <Image
                                src={data.images[activeImage] || data.images[0]}
                                alt={data.title}
                                width={800}
                                height={800}
                                style={{
                                    width: "90%",
                                    height: "90%",
                                    objectFit: "contain",
                                }}
                            />

                            <Chip
                                label={`-${Math.round(data.discountPercentage)}%`}
                                sx={{
                                    position: "absolute",
                                    top: 20,
                                    left: 20,
                                    bgcolor: green,
                                    color: mode ? "#FFFFFF" : "#273F34",
                                    fontWeight: 600,
                                    borderRadius: "8px",
                                }}
                            />


                            <IconButton
                                aria-label="Add to wishlist"
                                onClick={addFav}
                                sx={{
                                    position: "absolute",
                                    top: 16,
                                    right: 16,
                                    bgcolor: surface,
                                    color: green,
                                    width: 45,
                                    height: 45,

                                    "&:hover": {
                                        bgcolor: surface,
                                        color: "#D66B6B",
                                    },
                                }}
                            >
                                {isFavorite
                                    ? <FavoriteIcon sx={{ color: "#D66B6B" }} />
                                    : <FavoriteBorderIcon />
                                }
                            </IconButton>

                        </Box>


                        {data.images.length > 1 && (
                            <Stack
                                direction="row"
                                spacing={1.5}
                                sx={{
                                    mt: 2,
                                    overflowX: "auto",
                                }}
                            >
                                {data.images.map((img, index) => (
                                    <Box
                                        key={index}
                                        onClick={() => setActiveImage(index)}
                                        sx={{
                                            width: 85,
                                            height: 85,
                                            flexShrink: 0,
                                            bgcolor: imageBg,
                                            borderRadius: "12px",
                                            cursor: "pointer",
                                            border: activeImage === index
                                                ? `2px solid ${green}`
                                                : `1px solid ${border}`,
                                            overflow: "hidden",
                                        }}
                                    >
                                        <Image
                                            src={img}
                                            alt={data.title}
                                            width={100}
                                            height={100}
                                            style={{
                                                width: "100%",
                                                height: "100%",
                                                objectFit: "contain",
                                            }}
                                        />
                                    </Box>
                                ))}
                            </Stack>
                        )}

                    </Grid>

                    <Grid size={{ xs: 12, md: 6 }}>

                        <Stack spacing={2.5}>


                            <Typography
                                sx={{
                                    color: muted,
                                    fontSize: 12,
                                    letterSpacing: 2,
                                    fontWeight: 600,
                                    textTransform: "uppercase",
                                }}
                            >
                                {data.category}
                                {data.brand && ` / ${data.brand}`}
                            </Typography>


                            <Typography
                                component="h1"
                                sx={{
                                    fontFamily: "Georgia, serif",
                                    fontSize: { xs: 30, md: 42 },
                                    lineHeight: 1.2,
                                    color: text,
                                    fontWeight: 500,
                                }}
                            >
                                {data.title}
                            </Typography>


                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{
                                    alignItems: "center",
                                    flexWrap: "wrap",
                                }}
                            >
                                <Rating
                                    value={data.rating}
                                    precision={0.1}
                                    readOnly
                                    sx={{
                                        color: "#B69A57",
                                        "& .MuiRating-iconEmpty": {
                                            color: mode ? "#D6D9D0" : "#52685A",
                                        },
                                    }}
                                />

                                <Typography sx={{ color: muted, fontSize: 13 }}>
                                    {data.rating} ({data.reviews.length} reviews)
                                </Typography>
                            </Stack>

                            <Stack
                                direction="row"
                                spacing={2}
                                sx={{ alignItems: "center" }}
                            >
                                <Typography
                                    sx={{
                                        color: green,
                                        fontSize: 34,
                                        fontWeight: 700,
                                    }}
                                >
                                    ${(data.price - (
                                        data.price * data.discountPercentage / 100
                                    )).toFixed(2)}
                                </Typography>

                                <Typography
                                    sx={{
                                        color: muted,
                                        textDecoration: "line-through",
                                        fontSize: 19,
                                    }}
                                >
                                    ${data.price}
                                </Typography>
                            </Stack>

                            <Divider sx={{ borderColor: border }} />

                            <Typography
                                sx={{
                                    color: muted,
                                    fontSize: 15,
                                    lineHeight: 1.9,
                                }}
                            >
                                {data.description}
                            </Typography>


                            <Stack
                                direction="row"
                                spacing={1}
                                sx={{ alignItems: "center" }}
                            >
                                <Box
                                    sx={{
                                        width: 9,
                                        height: 9,
                                        borderRadius: "50%",
                                        bgcolor: data.stock === 0
                                            ? "#D66B6B"
                                            : data.availabilityStatus === "Low Stock"
                                                ? "#D6A348"
                                                : "#79A47C",
                                    }}
                                />

                                <Typography sx={{ color: muted, fontSize: 13 }}>
                                    {data.availabilityStatus} · {data.stock} available
                                </Typography>
                            </Stack>


                            <Stack
                                direction="row"
                                spacing={2}
                                sx={{ alignItems: "center" }}
                            >
                                <Stack
                                    direction="row"
                                    sx={{
                                        alignItems: "center",
                                        border: `1px solid ${border}`,
                                        bgcolor: surface,
                                        borderRadius: "10px",
                                        height: 48,
                                    }}
                                >

                                    <IconButton
                                        aria-label="Decrease quantity"
                                        onClick={() => setQuantity(quantity - 1)}
                                        disabled={quantity <= 1}
                                        sx={{ color: green, width: 38 }}
                                    >
                                        −
                                    </IconButton>

                                    <Typography
                                        sx={{
                                            minWidth: 24,
                                            textAlign: "center",
                                            fontWeight: 600,
                                        }}
                                    >
                                        {quantity}
                                    </Typography>

                                    <IconButton
                                        aria-label="Increase quantity"
                                        onClick={() => setQuantity(quantity + 1)}
                                        disabled={quantity >= data.stock}
                                        sx={{ color: green, width: 38 }}
                                    >
                                        +
                                    </IconButton>

                                </Stack>

                                <Button
                                    onClick={() => addPro({ ...data, quantity })}
                                    fullWidth
                                    variant="contained"
                                    disabled={data.stock === 0}
                                    startIcon={<ShoppingCartOutlinedIcon />}
                                    sx={{
                                        bgcolor: green,
                                        color: mode ? "#FFFFFF" : "#273F34",
                                        height: 48,
                                        borderRadius: "10px",
                                        textTransform: "none",
                                        fontWeight: 600,
                                        boxShadow: "none",

                                        "&:hover": {
                                            bgcolor: mode ? "#405C4B" : "#DCE4C4",
                                            boxShadow: "none",
                                        },
                                    }}
                                >
                                    Add to Cart
                                </Button>
                            </Stack>

                            <Divider sx={{ borderColor: border }} />


                            <Box
                                sx={{
                                    bgcolor: surface,
                                    border: `1px solid ${border}`,
                                    borderRadius: "14px",
                                    p: 2.5,
                                }}
                            >

                                <Stack spacing={2}>

                                    <Stack
                                        direction="row"
                                        spacing={1.5}
                                        sx={{ alignItems: "center" }}
                                    >
                                        <LocalShippingOutlinedIcon sx={{ color: green }} />

                                        <Box>
                                            <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                                                Shipping
                                            </Typography>

                                            <Typography sx={{ fontSize: 12, color: muted }}>
                                                {data.shippingInformation}
                                            </Typography>
                                        </Box>
                                    </Stack>

                                    <Divider sx={{ borderColor: border }} />

                                    <Box>
                                        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                                            Warranty
                                        </Typography>

                                        <Typography sx={{ fontSize: 12, color: muted }}>
                                            {data.warrantyInformation}
                                        </Typography>
                                    </Box>

                                    <Divider sx={{ borderColor: border }} />

                                    <Box>
                                        <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                                            Return Policy
                                        </Typography>

                                        <Typography sx={{ fontSize: 12, color: muted }}>
                                            {data.returnPolicy}
                                        </Typography>
                                    </Box>

                                </Stack>

                            </Box>

                        </Stack>

                    </Grid>

                </Grid>


                <Box sx={{ mt: 6 }}>

                    <Tabs
                        value={tab}
                        onChange={(e, newValue) => setTab(newValue)}
                        variant="scrollable"
                        scrollButtons="auto"
                        sx={{
                            borderBottom: `1px solid ${border}`,

                            "& .MuiTabs-indicator": {
                                bgcolor: green,
                            },

                            "& .MuiTab-root": {
                                color: muted,
                                textTransform: "none",
                                fontWeight: 500,
                                fontSize: 14,
                            },

                            "& .MuiTab-root.Mui-selected": {
                                color: green,
                                fontWeight: 700,
                            },
                        }}
                    >
                        <Tab label="Description" />
                        <Tab label="Specifications" />
                        <Tab label={`Reviews (${data.reviews.length})`} />
                    </Tabs>

                    <Box
                        sx={{
                            bgcolor: surface,
                            border: `1px solid ${border}`,
                            borderRadius: "16px",
                            p: { xs: 2, md: 4 },
                            mt: 3,
                        }}
                    >


                        {tab === 0 && (
                            <>
                                <Typography sx={{ fontSize: 20, fontWeight: 600, mb: 2 }}>
                                    About this product
                                </Typography>

                                <Typography sx={{ color: muted, lineHeight: 1.9 }}>
                                    {data.description}
                                </Typography>
                            </>
                        )}


                        {tab === 1 && (
                            <Stack spacing={2}>

                                {[
                                    ["Brand", data.brand || "Not specified"],
                                    ["Category", data.category],
                                    ["SKU", data.sku],
                                    ["Weight", data.weight],
                                    ["Width", data.dimensions.width],
                                    ["Height", data.dimensions.height],
                                    ["Depth", data.dimensions.depth],
                                    ["Minimum Order Quantity", data.minimumOrderQuantity],
                                    ["Availability", data.availabilityStatus],
                                ].map(([label, value]) => (

                                    <Box key={label}>

                                        <Stack
                                            direction="row"
                                            sx={{
                                                justifyContent: "space-between",
                                                alignItems: "center",
                                                gap: 2,
                                                mb: 2,
                                            }}
                                        >
                                            <Typography sx={{ color: muted, fontSize: 14 }}>
                                                {label}
                                            </Typography>

                                            <Typography sx={{ color: text, fontSize: 14 }}>
                                                {value}
                                            </Typography>
                                        </Stack>

                                        <Divider sx={{ borderColor: border }} />

                                    </Box>

                                ))}

                            </Stack>
                        )}


                        {tab === 2 && (
                            <Stack spacing={3}>

                                {data.reviews.map((review, index) => (

                                    <Box key={index}>

                                        <Typography sx={{ fontWeight: 600, mb: 0.5 }}>
                                            {review.reviewerName}
                                        </Typography>

                                        <Rating
                                            value={review.rating}
                                            readOnly
                                            size="small"
                                            sx={{ color: "#B69A57" }}
                                        />

                                        <Typography sx={{ color: muted, fontSize: 14, mt: 1 }}>
                                            {review.comment}
                                        </Typography>

                                        <Typography sx={{ color: muted, fontSize: 11, mt: 1 }}>
                                            {review.date.split("T")[0]}
                                        </Typography>

                                        <Divider sx={{ borderColor: border, mt: 2 }} />

                                    </Box>

                                ))}

                            </Stack>
                        )}

                    </Box>
                </Box>

            </Container>
        </Box>
    );
}