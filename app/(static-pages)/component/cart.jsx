"use client"
import React, { useContext } from 'react'
import shopContext from '../context/fetchContext'
import { ThemeContext } from '../context/ThemeContext'
import Image from "next/image"
import Link from "next/link"
import { WishlistContext } from '../context/wishlistContext'

import {
  Card,
  CardContent,
  Box,
  Typography,
  Stack,
  Rating,
  Chip,
  Button,
  IconButton,
} from "@mui/material"

import FavoriteIcon from "@mui/icons-material/Favorite"
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder"
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined"
import useBasket from '../store/store'

export default function Cart() {

  const item = useContext(shopContext)
  const { mode } = useContext(ThemeContext)

  const addPro = useBasket(state => state.addPro)

  const green = mode ? "#273F34" : "#C9D3A8";
  const muted = mode ? "#849187" : "#B8C5B8";

  const { wishlist, setWishlist } = useContext(WishlistContext)


  const addFav = (myItem) => {
    if (wishlist.includes(myItem.id))
      setWishlist(prev => prev.filter(val => val !== myItem.id))

    else
      setWishlist(prev => [...prev, myItem.id])

  }

  return (
    <Card
      elevation={0}
      sx={{
        position: "relative",
        cursor: "pointer",
        width: "100%",
        maxWidth: 320,
        height: "100%",
        bgcolor: mode ? "#FFFFFF" : "#26382E",
        color: mode ? "#273F34" : "#F7F5EF",
        border: mode
          ? "1px solid #E3E6DC"
          : "1px solid #3D5145",
        borderRadius: "16px",
        p: 1.5,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        transition: "all 0.3s ease",

        "&:hover": {
          transform: "translateY(-5px)",
          boxShadow: mode
            ? "0 10px 30px rgba(39,63,52,0.10)"
            : "0 10px 30px rgba(0,0,0,0.25)",
          borderColor: mode ? "#A4B39D" : "#647B69",
        },
      }}
    >

      <Box
        component={Link}
        href={`/${item.id}`}
        aria-label={`View ${item.title}`}
        sx={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          borderRadius: "inherit",
        }}
      />

      <Box
        component="figure"
        sx={{
          position: "relative",
          height: 220,
          width: "100%",
          m: 0,
          bgcolor: mode ? "#F2F3ED" : "#304438",
          borderRadius: "12px",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          "&:hover img": {
            transform: "scale(1.07)",
          },
        }}
      >

        <Image
          width={1200}
          height={800}
          alt={item.title}
          src={item.images[0]}
          style={{
            width: "90%",
            height: "90%",
            objectFit: "contain",
            transition: "transform 0.4s ease",
          }}
        />

        <Chip
          label={`-${Math.round(item.discountPercentage)}%`}
          size="small"
          sx={{
            position: "absolute",
            top: 12,
            left: 12,
            bgcolor: green,
            color: mode ? "#FFFFFF" : "#273F34",
            fontSize: 12,
            fontWeight: 600,
            borderRadius: "6px",
          }}
        />

        <IconButton
          aria-label="Add to wishlist"
          onClick={() => addFav(item)}
          sx={{
            zIndex: 2,
            position: "absolute",
            top: 10,
            right: 10,
            width: 36,
            height: 36,
            bgcolor: mode ? "#FFFFFF" : "#1C2923",
            color: green,
            boxShadow: "0 2px 8px rgba(0,0,0,0.06)",

            "&:hover": {
              bgcolor: mode ? "#E1E4D6" : "#405548",
              color: "#D66B6B",
            },
          }}
        >
          {
            wishlist.includes(item.id)
              ? <FavoriteIcon sx={{ fontSize: 20, color: "#D66B6B" }} />
              : <FavoriteBorderIcon sx={{ fontSize: 20 }} />
          }
        </IconButton>

      </Box>

      <CardContent
        sx={{
          px: 0.5,
          pt: 2,
          pb: "4px !important",
          flexGrow: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >

        <Typography
          sx={{
            color: muted,
            fontSize: 10,
            fontWeight: 600,
            letterSpacing: 1,
            textTransform: "uppercase",
            mb: 0.8,
          }}
        >
          {item.category}
          {item.brand && ` · ${item.brand}`}
        </Typography>

        <Typography
          component="h2"
          sx={{
            fontSize: 16,
            fontWeight: 600,
            lineHeight: 1.5,
            color: mode ? "#273F34" : "#F7F5EF",
            minHeight: 48,
            mb: 1,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {item.title}
        </Typography>

        <Stack
          direction="row"
          alignItems="center"
          spacing={0.7}
          sx={{ mb: 1.5 }}
        >
          <Rating
            value={item.rating}
            precision={0.1}
            size="small"
            readOnly
            sx={{
              fontSize: 17,
              "& .MuiRating-iconFilled": {
                color: "#B69A57",
              },
              "& .MuiRating-iconEmpty": {
                color: mode ? "#D6D9D0" : "#52685A",
              },
            }}
          />

          <Typography
            sx={{
              fontSize: 11,
              color: muted,
            }}
          >
            {item.rating} ({item.reviews.length} reviews)
          </Typography>
        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          spacing={1.5}
          sx={{ mt: "auto", mb: 1 }}
        >

          <Typography
            component="h3"
            sx={{
              fontSize: 23,
              fontWeight: 700,
              color: green,
            }}
          >
            ${(item.price - (item.price * item.discountPercentage / 100)).toFixed(2)}
          </Typography>

          <Typography
            sx={{
              fontSize: 14,
              color: muted,
              textDecoration: "line-through",
            }}
          >
            ${item.price}
          </Typography>

        </Stack>

        <Stack
          direction="row"
          alignItems="center"
          spacing={0.7}
          sx={{ mb: 2 }}
        >
          <Box
            sx={{
              width: 7,
              height: 7,
              borderRadius: "50%",
              bgcolor: item.stock === 0
                ? "#D66B6B"
                : item.availabilityStatus === "Low Stock"
                  ? "#D6A348"
                  : "#79A47C",
            }}
          />

          <Typography
            sx={{
              fontSize: 11,
              color: muted,
            }}
          >
            {item.availabilityStatus}
          </Typography>
        </Stack>

        <Button
          onClick={() => addPro(item)}
          fullWidth
          variant="contained"
          disabled={item.stock === 0}
          startIcon={<ShoppingCartOutlinedIcon />}
          sx={{
            position: "relative",
            zIndex: 2,
            bgcolor: green,
            color: mode ? "#FFFFFF" : "#273F34",
            borderRadius: "9px",
            py: 1.2,
            textTransform: "none",
            fontSize: 13,
            fontWeight: 500,
            boxShadow: "none",
            transition: "all 0.3s ease",

            "&:hover": {
              bgcolor: mode ? "#405C4B" : "#DCE4C4",
              boxShadow: "none",
            },
          }}
        >
          Add to Cart
        </Button>

      </CardContent>
    </Card>
  )
}
