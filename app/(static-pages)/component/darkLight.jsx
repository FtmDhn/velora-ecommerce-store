"use client"
import React, { useContext, useEffect, useState } from 'react'
import { Box } from '@mui/material'
import LightModeIcon from '@mui/icons-material/LightMode'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import { ThemeContext, ThemeProvider } from "../context/ThemeContext"

export default function DarkLight({ onModeChange }) {

  const { mode, change } = useContext(ThemeContext)

  return (
    <Box
      onClick={change}
      sx={{
        width: '70px',
        height: '34px',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        borderRadius: '30px',
        cursor: 'pointer',
        flexShrink: 0,
        boxSizing: 'border-box',
        bgcolor: mode ? '#E1E4D6' : '#35483D',
        border: mode
          ? '1px solid #D6DED2'
          : '1px solid #52685A',
        transition: 'all 0.3s ease',
      }}
    >
      <LightModeIcon
        sx={{
          position: 'absolute',
          left: '9px',
          fontSize: 17,
          color: '#A4AD96',
        }}
      />

      <DarkModeIcon
        sx={{
          position: 'absolute',
          right: '9px',
          fontSize: 17,
          color: '#A4AD96',
        }}
      />

      <Box
        sx={{
          position: 'absolute',
          top: '3px',
          left: mode ? '3px' : '39px',
          width: '26px',
          height: '26px',
          borderRadius: '50%',
          bgcolor: mode ? '#FFFFFF' : '#C9D3A8',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 6px rgba(0,0,0,0.15)',
          transition: 'all 0.3s ease',
        }}
      >
        {mode ? (
          <LightModeIcon sx={{ fontSize: 17, color: '#C49B45' }} />
        ) : (
          <DarkModeIcon sx={{ fontSize: 17, color: '#273F34' }} />
        )}
      </Box>
    </Box>
  )
}
