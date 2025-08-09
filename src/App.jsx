import Header from './components/Header.jsx'
import ProjectForm from './components/ProjectForm.jsx'
import SearchBar from './components/SearchBar.jsx'
import ProjectList from './components/ProjectList.jsx'
import styles from './styles/App.module.css'

export default function App() {
  return (
    <div className={styles.shell}>
      <Header />
      <main className={styles.main}>
        <section className={styles.addPanel} aria-labelledby="add-heading">
          <h2 id="add-heading">Add Project</h2>
          <ProjectForm />
        </section>

        <section className={styles.listPanel} aria-labelledby="list-heading">
          <h2 className="sr-only" id="list-heading">Projects</h2>
          <SearchBar />
          <ProjectList />
        </section>
      </main>
    </div>
  )
}
