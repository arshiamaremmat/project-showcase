import { useMemo } from 'react'
import { useProjects } from '../store/ProjectsContext.jsx'
import ProjectCard from './ProjectCard.jsx'
import styles from '../styles/List.module.css'

export default function ProjectList() {
  const { state } = useProjects()
  const filtered = useMemo(() => {
    const q = state.query.trim().toLowerCase()
    if (!q) return state.projects
    return state.projects.filter(p =>
      p.title.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
    )
  }, [state.query, state.projects])

  if (!filtered.length) return <p className={styles.empty}>No projects match your search.</p>

  return (
    <ul className={styles.list} aria-live="polite">
      {filtered.map(p => <ProjectCard key={p.id} project={p} />)}
    </ul>
  )
}
