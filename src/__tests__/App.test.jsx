import { describe, it, expect } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ProjectsProvider } from '../store/ProjectsContext.jsx'
import App from '../App.jsx'

function renderApp() {
  return render(<ProjectsProvider><App /></ProjectsProvider>)
}

describe('Project Showcase', () => {
  it('renders header and initial projects', () => {
    renderApp()
    expect(screen.getByRole('heading', { name: /personal project showcase/i })).toBeInTheDocument()
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(3)
  })

  it('adds a new project from the form', async () => {
    const user = userEvent.setup()
    renderApp()
    await user.type(screen.getByLabelText(/title/i), 'New App')
    await user.type(screen.getByLabelText(/description/i), 'Cool thing')
    await user.click(screen.getByRole('button', { name: /add/i }))
    expect(screen.getByRole('heading', { level: 3, name: /new app/i })).toBeInTheDocument()
  })

  it('filters projects via search', async () => {
    const user = userEvent.setup()
    renderApp()
    const input = screen.getByRole('textbox', { name: /search projects/i })
    await user.type(input, 'project 2')
    const list = screen.getByRole('list')
    const cards = within(list).getAllByRole('heading', { level: 3 })
    expect(cards).toHaveLength(1)
    expect(cards[0]).toHaveTextContent(/project 2/i)
  })
})
