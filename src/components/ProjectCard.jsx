import styles from '../styles/Card.module.css'

export default function ProjectCard({ project }) {
  return (
    <li className={styles.card}>
      <div className={styles.thumb} aria-hidden="true">✕</div>
      <div className={styles.meta}>
        <h3>{project.title}</h3>
        <p>{project.description || 'Description of the project'}</p>
      </div>
    </li>
  )
}
