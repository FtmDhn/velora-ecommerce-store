'use client'
import React, { createContext, useEffect, useState } from 'react'
export const WishlistContext = createContext()
export default function WishlistProvider({ children }) {

    const [wishlist, setWishlist] = useState([])
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {

        let temp = localStorage.getItem('favId')

        if (temp) {
            setWishlist(JSON.parse(temp))
        }

        setLoaded(true)

    }, [])

    useEffect(() => {

        if (loaded) {
            localStorage.setItem('favId', JSON.stringify(wishlist))
        }

    }, [wishlist, loaded])

    return (
        <WishlistContext.Provider value={{ wishlist, setWishlist }}>
            {children}
        </WishlistContext.Provider>
    )
}