import { useProjects } from '../store/ProjectsContext.jsx'
import styles from '../styles/Search.module.css'

export default function SearchBar() {
  const { state, dispatch } = useProjects()
  return (
    <div className={styles.searchWrap}>
      <input
        aria-label="Search Projects"
        placeholder="Search Projects"
        value={state.query}
        onChange={(e) => dispatch({ type: 'SET_QUERY', payload: e.target.value })}
      />
    </div>
  )
}
