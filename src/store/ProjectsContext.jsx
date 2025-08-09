import React, { createContext, useContext, useMemo, useReducer, useEffect } from 'react'

const ProjectsContext = createContext(null)

const initialProjects = [
  { id: crypto.randomUUID(), title: 'Project 1', description: 'Description of the project', imageUrl: '' },
  { id: crypto.randomUUID(), title: 'Project 2', description: 'Description of the project', imageUrl: '' },
  { id: crypto.randomUUID(), title: 'Project 3', description: 'Description of the project', imageUrl: '' },
]

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE': return { ...state, ...action.payload }
    case 'ADD_PROJECT': return { ...state, projects: [action.payload, ...state.projects] }
    case 'SET_QUERY': return { ...state, query: action.payload }
    default: return state
  }
}

export function ProjectsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, { projects: initialProjects, query: '' })

  // Optional persistence
  useEffect(() => {
    const saved = localStorage.getItem('project-showcase')
    if (saved) dispatch({ type: 'HYDRATE', payload: JSON.parse(saved) })
  }, [])
  useEffect(() => {
    localStorage.setItem('project-showcase', JSON.stringify(state))
  }, [state])

  const value = useMemo(() => ({ state, dispatch }), [state])
  return <ProjectsContext.Provider value={value}>{children}</ProjectsContext.Provider>
}

export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider')
  return ctx
}
