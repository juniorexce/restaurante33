import React, { createContext, useContext, useState, useCallback } from 'react'

const SearchContext = createContext()

export const useSearch = () => {
  const ctx = useContext(SearchContext)
  if (!ctx) throw new Error('useSearch must be used within SearchProvider')
  return ctx
}

export const SearchProvider = ({ children }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchHistory, setSearchHistory] = useState([])

  const addSearch = useCallback((query) => {
    const trimmed = query.trim()
    if (!trimmed) return
    setSearchHistory((prev) => [trimmed, ...prev.filter((s) => s !== trimmed)].slice(0, 10))
  }, [])

  const clearSearch = useCallback(() => {
    setSearchQuery('')
  }, [])

  return (
    <SearchContext.Provider
      value={{ searchQuery, setSearchQuery, searchHistory, addSearch, clearSearch }}
    >
      {children}
    </SearchContext.Provider>
  )
}
