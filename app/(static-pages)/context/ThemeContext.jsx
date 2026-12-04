"use client"
import React, { createContext, useEffect, useState } from "react"
export const ThemeContext = createContext()

export function ThemeProvider({ children }) {
    const [mode, setMode] = useState(true)
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        try {
            const saved = localStorage.getItem("mode")
            setMode(saved !== "false")
        } catch (e) { }
        setMounted(true)
    }, [])

    const change = () => {
        setMode((prev) => {
            const newMode = !prev
            try {
                localStorage.setItem("mode", String(newMode))
            } catch (e) { }
            return newMode
        })
    }

    if (!mounted) return null

    return (
        <ThemeContext.Provider value={{ mode, setMode, change }}>
            {children}
        </ThemeContext.Provider>
    )
}