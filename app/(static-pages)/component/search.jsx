"use client"
import React, { useState, useContext, useEffect } from "react"
import {
  TextField,
  InputAdornment,
  IconButton,
  Box,
  Typography,
  ClickAwayListener,
} from "@mui/material"
import SearchIcon from "@mui/icons-material/Search"
import CloseIcon from "@mui/icons-material/Close"
import useFetch from "./useFetch"
import Cart from "./cart"
import shopContext from "../context/fetchContext"
import { ThemeContext } from "../context/ThemeContext"
import { usePathname } from "next/navigation"

export default function Search() {

  const [search, setSearch] = useState("")
  const [open, setOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  let data = useFetch(
    'https://dummyjson.com/products/search?q=' + encodeURIComponent(search)
  )

  const { mode } = useContext(ThemeContext)
  const green = mode ? "#273F34" : "#E4EAD0"
  const surface = mode ? "#FFFFFF" : "#18231D"
  const soft = mode ? "#F1F0E9" : "#1E2C24"
  const muted = mode ? "#667A6B" : "#97A89B"
  const border = mode ? "#E3E6DC" : "#2B3C32"
  const accent = mode ? "#8A7548" : "#D6B96E"

  return (

    <ClickAwayListener onClickAway={() => setOpen(false)}>

      <Box sx={{ position: "relative", width: "100%" }}>

        <TextField
          fullWidth
          size="small"
          placeholder="Search products..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          onFocus={() => setOpen(true)}
          onClick={() => setOpen(true)}

          sx={{
            "& .MuiOutlinedInput-root": {
              backgroundColor: soft,
              borderRadius: "30px",
              height: "44px",
              paddingRight: "8px",
              transition: "all 0.3s ease",

              "& fieldset": {
                borderColor: border,
              },

              "&:hover fieldset": {
                borderColor: green,
              },

              "&.Mui-focused": {
                backgroundColor: surface,

                boxShadow: mode
                  ? "0 0 0 3px rgba(39,63,52,0.08)"
                  : "0 0 0 3px rgba(228,234,208,0.08)",

                "& fieldset": {
                  borderColor: green,
                  borderWidth: "1px",
                },
              },
            },

            "& input": {
              fontSize: "13px",
              color: green,
              paddingLeft: "4px",

              "&::placeholder": {
                color: muted,
                opacity: 1,
              },
            },
          }}

          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon
                    sx={{
                      color: muted,
                      fontSize: 21,
                    }}
                  />
                </InputAdornment>
              ),

              endAdornment: search && (
                <InputAdornment position="end">
                  <IconButton
                    size="small"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    sx={{
                      color: muted,

                      "&:hover": {
                        color: green,
                      },
                    }}
                  >
                    <CloseIcon sx={{ fontSize: 17 }} />
                  </IconButton>
                </InputAdornment>
              ),
            },
          }}
        />

        {open && search.trim() !== "" && data?.products && (

          <Box
            sx={{
              position: "absolute",
              top: "calc(100% + 12px)",
              right: 0,

              width: {
                xs: "100%",
                md: "480px",
                lg: "520px",
              },

              maxWidth: "calc(100vw - 32px)",

              bgcolor: surface,
              border: `1px solid ${border}`,
              borderRadius: "18px",
              overflow: "hidden",

              boxShadow: mode
                ? "0 15px 45px rgba(39,63,52,0.15)"
                : "0 15px 45px rgba(0,0,0,0.45)",

              zIndex: 1500,

              animation: "searchAppear 0.2s ease",

              "@keyframes searchAppear": {
                from: {
                  opacity: 0,
                  transform: "translateY(-5px)",
                },

                to: {
                  opacity: 1,
                  transform: "translateY(0)",
                },
              },
            }}
          >

            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                flexWrap: "wrap",
                gap: 1,
                px: 2,
                py: 1.8,
                borderBottom: `1px solid ${border}`,
              }}
            >

              <Box>

                <Typography
                  sx={{
                    color: accent,
                    fontSize: 10,
                    fontWeight: 600,
                    letterSpacing: 2,
                    mb: 0.5,
                  }}
                >
                  DISCOVER VELORA
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "Georgia, serif",
                    color: green,
                    fontSize: 21,
                    fontWeight: 500,
                  }}
                >
                  Search Results
                </Typography>

              </Box>

              <Box
                sx={{
                  bgcolor: soft,
                  color: muted,
                  fontSize: 11,
                  px: 1.5,
                  py: 0.8,
                  borderRadius: "20px",
                  border: `1px solid ${border}`,
                }}
              >
                {data.products.length} Products
              </Box>

            </Box>

            <Box
              sx={{
                maxHeight: "min(450px, 60vh)",
                overflowY: "auto",
                overflowX: "hidden",
                p: 1.5,

                display: "grid",

                gridTemplateColumns: {
                  xs: "minmax(0, 1fr)",
                  md: "repeat(2, minmax(0, 1fr))",
                },

                gap: 1.5,
                alignItems: "stretch",

                "&::-webkit-scrollbar": {
                  width: "5px",
                },

                "&::-webkit-scrollbar-thumb": {
                  backgroundColor: mode
                    ? "#C5CDBB"
                    : "#405348",

                  borderRadius: "10px",
                },
              }}
            >

              {search.trim() !== "" && data && data.products.map((val) => {

                return (

                  <shopContext.Provider key={val.id} value={val}>

                    <Box
                      sx={{
                        minWidth: 0,
                        width: "100%",

                        "& > *": {
                          width: "100%",
                          maxWidth: "100%",
                          minWidth: 0,
                          margin: 0,
                        },

                        "& .MuiCard-root": {
                          width: "100%",
                          maxWidth: "100%",
                          borderRadius: "12px",
                        },

                        "& .MuiCardMedia-root, & figure": {
                          height: "135px",
                          margin: 0,
                        },

                        "& .MuiCardContent-root": {
                          padding: "12px",
                        },

                        "& .MuiTypography-h5": {
                          fontSize: "16px",
                        },

                        "& .MuiTypography-h6": {
                          fontSize: "14px",
                        },

                        "& .MuiButton-root": {
                          fontSize: "11px",
                        },

                        "& .MuiChip-root": {
                          fontSize: "10px",
                          height: "22px",
                        },

                        "& .MuiRating-root": {
                          fontSize: "15px",
                        },

                        "& .MuiIconButton-root": {
                          padding: "6px",
                        },
                      }}
                    >
                      <Cart />
                    </Box>
                  </shopContext.Provider>
                )
              })}

              {data.products.length === 0 && (

                <Box
                  sx={{
                    gridColumn: "1 / -1",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    py: 5,
                    px: 2,
                  }}
                >

                  <Box
                    sx={{
                      width: 65,
                      height: 65,
                      bgcolor: soft,
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      mb: 2,
                    }}
                  >
                    <SearchIcon
                      sx={{
                        fontSize: 30,
                        color: muted,
                      }}
                    />
                  </Box>

                  <Typography
                    sx={{
                      color: green,
                      fontFamily: "Georgia, serif",
                      fontSize: 21,
                      mb: 1,
                    }}
                  >
                    No products found
                  </Typography>

                  <Typography
                    sx={{
                      color: muted,
                      fontSize: 12,
                      lineHeight: 1.8,
                    }}
                  >
                    Try searching for a different product.
                  </Typography>

                </Box>

              )}

            </Box>

          </Box>

        )}

      </Box>

    </ClickAwayListener>
  )
}