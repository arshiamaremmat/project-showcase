import { useState } from 'react'
import { useProjects } from '../store/ProjectsContext.jsx'
import styles from '../styles/Panel.module.css'

export default function ProjectForm() {
  const { dispatch } = useProjects()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    dispatch({
      type: 'ADD_PROJECT',
      payload: { id: crypto.randomUUID(), title: title.trim(), description: description.trim(), imageUrl: '' }
    })
    setTitle('')
    setDescription('')
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form} aria-label="Add project">
      <label htmlFor="title">Title</label>
      <input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Project title" />

      <label htmlFor="desc">Description</label>
      <textarea id="desc" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Brief description" rows={4} />

      <button type="submit" className={styles.primary} disabled={!title.trim()}>Add</button>
    </form>
  )
}
