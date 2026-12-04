'use client'
import React, { useContext } from 'react'
import { Snackbar, Alert, AlertTitle } from '@mui/material'
import { ThemeContext } from '../context/ThemeContext'
import useBasket from '../store/store'

export default function BasketNotification() {

    const { mode } = useContext(ThemeContext)

    const notification = useBasket(state => state.notification)

    const closeNotification = useBasket(
        state => state.closeNotification
    )

    const success = notification.severity === 'success'

    const handleClose = (event, reason) => {
        if (reason === 'clickaway') return

        closeNotification()
    }

    return (

        <Snackbar
            key={notification.id}
            open={notification.open}
            autoHideDuration={3500}
            onClose={handleClose}

            anchorOrigin={{
                vertical: 'top',
                horizontal: 'right'
            }}

            sx={{
                top: { xs: '85px', sm: '105px' },
                maxWidth: 400,
                zIndex: 9999
            }}
        >

            <Alert
                severity={notification.severity}
                onClose={closeNotification}
                variant="outlined"

                sx={{
                    width: '100%',
                    minWidth: { xs: 0, sm: 320 },

                    bgcolor: mode ? '#FFFFFF' : '#26382E',

                    color: mode ? '#273F34' : '#E4EAD0',

                    border: `1px solid ${success
                            ? (mode ? '#D3E3D4' : '#526B55')
                            : (mode ? '#E5D8B8' : '#8A7548')
                        }`,

                    borderLeft: `4px solid ${success ? '#79A47C' : '#D6A348'
                        }`,

                    borderRadius: '14px',
                    px: 2,
                    py: 1.5,
                    fontSize: 13,

                    boxShadow: mode
                        ? '0 10px 35px rgba(39,63,52,0.12)'
                        : '0 10px 35px rgba(0,0,0,0.35)',

                    '& .MuiAlert-icon': {
                        color: success
                            ? (mode ? '#54855B' : '#A5D6A7')
                            : (mode ? '#A38443' : '#D6B96E'),

                        fontSize: 26,
                        alignItems: 'center'
                    },

                    '& .MuiAlert-message': {
                        color: mode ? '#667A6B' : '#B8C5B8',
                        lineHeight: 1.7
                    },

                    '& .MuiAlert-action': {
                        color: mode ? '#849187' : '#B8C5B8'
                    }
                }}
            >

                <AlertTitle
                    sx={{
                        color: mode ? '#273F34' : '#E4EAD0',
                        fontSize: 14,
                        fontWeight: 600,
                        mb: 0.5
                    }}
                >
                    {notification.title}
                </AlertTitle>

                {notification.message}

            </Alert>

        </Snackbar>

    )
}