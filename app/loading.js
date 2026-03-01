import { Box, CircularProgress } from '@mui/material'
import React from 'react'

export default function Loading() {
    return (
        <Box sx={{ p: 4, textAlign: 'center' }}>
            <CircularProgress color="primary" />
        </Box>
    )
}
