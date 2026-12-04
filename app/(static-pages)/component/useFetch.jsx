'use client'
import React, { useEffect, useState } from 'react'

export default function useFetch(url) {
  const [data, setData] = useState(null)

  useEffect(() => {
    fetch(url)
      .then(res => {
        if (res.ok) return res.json()
        throw new Error('Failed to fetch products')
      })
      .then(para => setData(para))
      .catch(err => console.log(err))
  }, [url])
  return data
}