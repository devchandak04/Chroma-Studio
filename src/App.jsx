import { motion } from 'framer-motion'
import { Palette } from 'lucide-react'

function App() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 flex items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="flex flex-col items-center gap-3 rounded-2xl border border-neutral-800 bg-neutral-900/70 px-8 py-6 text-center shadow-lg"
      >
        <Palette className="h-8 w-8 text-indigo-400" aria-hidden="true" />
        <h1 className="text-xl font-semibold tracking-tight">CHROMA STUDIO</h1>
        <p className="text-sm text-neutral-400">
          Starter environment ready — React, Vite, Tailwind CSS, Framer Motion &amp; Lucide React.
        </p>
      </motion.div>
    </main>
  )
}

export default App
