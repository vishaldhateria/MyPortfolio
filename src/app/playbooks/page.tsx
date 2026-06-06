import { getPublishedPlaybooks } from '@/lib/payload'
import { PlaybooksListClient } from './playbooks-list-client'

export const metadata = {
  title: 'Playbooks',
  description: 'Step-by-step AI playbooks to solve real-world problems.',
}

export default async function PlaybooksPage() {
  const playbooks = await getPublishedPlaybooks(1)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl font-bold tracking-tight">Playbooks</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Step-by-step guides and proven playbooks for solving real-world AI
            challenges.
          </p>
        </div>
        <PlaybooksListClient playbooks={playbooks} />
      </div>
    </div>
  )
}