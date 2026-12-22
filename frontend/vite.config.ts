import { readFileSync } from 'node:fs'
import { defineConfig, type Plugin } from 'vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { projectProblems } from './src/projects.ts'

/** Stops the build when projects.json has a missing or wrong field. */
function checkProjects(): Plugin {
  return {
    name: 'check-projects',
    buildStart() {
      const file = new URL('./src/projects.json', import.meta.url)
      const problems = projectProblems(JSON.parse(readFileSync(file, 'utf8')))
      if (problems.length) this.error(`projects.json:\n  ${problems.join('\n  ')}`)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    checkProjects(),
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
