"use client"

import React, { createContext } from "react"

export const EventsContext = createContext(undefined)

export const EventsProvider = ({ children }) => {
  const value = {
    events: [],
    createEvent: () => {},
    updateEvent: () => {},
    deleteEvent: () => {},
    getUserEvents: () => [],
  }

  return <EventsContext.Provider value={value}>{children}</EventsContext.Provider>
}

export const useEvents = () => {
  const context = React.useContext(EventsContext)
  if (context === undefined) {
    throw new Error("useEvents must be used within EventsProvider")
  }
  return context
}
