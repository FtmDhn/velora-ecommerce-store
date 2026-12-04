'use client'
import React, { useState, useContext } from 'react'
import shopContext from '../context/fetchContext'
import Cart from '../component/cart'
import useFetch from '../component/useFetch'
import { ThemeContext } from '../context/ThemeContext'
import Pagination from '@mui/material/Pagination'

import {
  Box,
  Typography,
  FormControl,
  Select,
  MenuItem
} from '@mui/material'

export default function Shop() {

  const { mode } = useContext(ThemeContext)

  const data = useFetch('https://dummyjson.com/products?limit=0')

  const [sort, setSort] = useState('default')
  const [page, setPage] = useState(1)
  const per = 12

  let sortedData = data?.products ? [...data.products] : []

  if (sort == 'price-low') {
    sortedData.sort((a, b) => a.price - b.price)
  }

  if (sort == 'price-high') {
    sortedData.sort((a, b) => b.price - a.price)
  }

  if (sort == 'rating') {
    sortedData.sort((a, b) => b.rating - a.rating)
  }

  if (sort == 'discount') {
    sortedData.sort((a, b) => b.discountPercentage - a.discountPercentage)
  }

  if (sort == 'name-az') {
    sortedData.sort((a, b) => a.title.localeCompare(b.title))
  }

  if (sort == 'name-za') {
    sortedData.sort((a, b) => b.title.localeCompare(a.title))
  }

  const totalPages = Math.ceil(
    sortedData.length / per
  )

  const start = (page - 1) * per

  const end = start + per

  const paginatedData = sortedData.slice(start, end)

  const green = mode ? "#273F34" : "#C9D3A8"
  const muted = mode ? "#667A6B" : "#B8C5B8"

  return (

    <Box
      sx={{
        bgcolor: mode ? "#F7F5EF" : "#202D26",
        minHeight: "100vh",
        transition: "background-color 0.3s ease",
        px: { xs: 2, md: 4 },
        py: 4,
      }}
    >

      <Box sx={{ mb: 4 }}>

        <Typography
          component="h1"
          sx={{
            fontFamily: "Georgia, serif",
            fontSize: { xs: 32, md: 46 },
            fontWeight: 500,
            color: green,
            mb: 1,
          }}
        >
          All Products
        </Typography>

        <Typography
          sx={{
            color: muted,
            fontSize: 14,
          }}
        >
          Explore our collection and discover your favorites.
        </Typography>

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
          borderBottom: mode
            ? "1px solid #E3E6DC"
            : "1px solid #405348",
        }}
      >
        <Typography
          sx={{
            color: muted,
            fontSize: 14,
          }}
        >
          Showing {sortedData.length ? start + 1 : 0}–
          {Math.min(end, sortedData.length)} of {sortedData.length} products
        </Typography>

        <FormControl
          size="small"
          sx={{
            minWidth: 210,
          }}
        >

          <Select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value)
              setPage(1)
            }}
            sx={{
              bgcolor: mode ? "#FFFFFF" : "#26382E",
              color: green,
              borderRadius: "10px",
              fontSize: 13,

              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: mode ? "#D9DFD2" : "#405348",
              },

              "&:hover .MuiOutlinedInput-notchedOutline": {
                borderColor: green,
              },

              "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
                borderColor: green,
              },

              "& .MuiSelect-icon": {
                color: green,
              },
            }}

            MenuProps={{
              slotProps: {
                paper: {
                  sx: {
                    bgcolor: mode ? "#FFFFFF" : "#26382E",
                    color: green,
                    borderRadius: "12px",
                    mt: 1,
                    border: mode
                      ? "1px solid #E3E6DC"
                      : "1px solid #405348",

                    "& .MuiMenuItem-root": {
                      fontSize: 13,
                    },

                    "& .MuiMenuItem-root:hover": {
                      bgcolor: mode ? "#F2F3ED" : "#354B3D",
                    },

                    "& .MuiMenuItem-root.Mui-selected": {
                      bgcolor: mode ? "#E1E4D6" : "#405548",
                    },

                    "& .MuiMenuItem-root.Mui-selected:hover": {
                      bgcolor: mode ? "#D9DFCD" : "#49604F",
                    },
                  },
                },
              },
            }}
          >

            <MenuItem value="default">
              Sort by: Default
            </MenuItem>

            <MenuItem value="price-low">
              Price: Low to High
            </MenuItem>

            <MenuItem value="price-high">
              Price: High to Low
            </MenuItem>

            <MenuItem value="rating">
              Top Rated
            </MenuItem>

            <MenuItem value="discount">
              Best Discounts
            </MenuItem>

            <MenuItem value="name-az">
              Name: A-Z
            </MenuItem>

            <MenuItem value="name-za">
              Name: Z-A
            </MenuItem>

          </Select>

        </FormControl>

      </Box>

      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: {
            xs: 'repeat(1, minmax(0, 1fr))',
            sm: 'repeat(2, minmax(0, 1fr))',
            md: 'repeat(3, minmax(0, 1fr))',
            lg: 'repeat(4, minmax(0, 1fr))',
          },
          gap: 2.5,
        }}
      >

        {paginatedData.map((val) => {
          return (
            <shopContext.Provider key={val.id} value={val}>
              <Cart />
            </shopContext.Provider>
          )
        })}

      </Box>

      {totalPages > 1 && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            mt: 5,
            mb: 2,
          }}
        >
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, value) => {
              setPage(value)
              window.scrollTo({
                top: 0,
                behavior: "smooth"
              })
            }}
            shape="rounded"
            size="large"
            sx={{
              "& .MuiPaginationItem-root": {
                color: green,
                borderRadius: "10px",
                fontWeight: 500,
                transition: "all 0.3s ease",
              },

              "& .MuiPaginationItem-root:hover": {
                bgcolor: mode ? "#E1E4D6" : "#354B3D",
              },

              "& .MuiPaginationItem-root.Mui-selected": {
                bgcolor: green,
                color: mode ? "#FFFFFF" : "#273F34",
              },

              "& .MuiPaginationItem-root.Mui-selected:hover": {
                bgcolor: mode ? "#405C4B" : "#DCE4C4",
              },
            }}
          />
        </Box>
      )}

    </Box>
  )
}