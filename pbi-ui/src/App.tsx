import { useEffect, useState } from 'react'
import MeasuresPage from './pages/MeasuresPage'
import ChartsPage from './pages/ChartsPage'
import TablesPage from './pages/TablesPage'
import DimensionsPage from './pages/DimensionsPage'

const DEFAULT_DATASET_ID = (import.meta.env.VITE_DEFAULT_DATASET_ID as string) || '00000000-0000-0000-0000-000000000000'

export default function App() {
  const [datasetId] = useState(DEFAULT_DATASET_ID)
  const [hash, setHash] = useState(typeof window !== 'undefined' ? window.location.hash : '')

  useEffect(() => {
    const onHash = () => setHash(window.location.hash)
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  return (
    <div style={{ padding: 20, fontFamily: 'Inter, system-ui, sans-serif' }}>
      <h1>Power BI KPIs (Measures) with Filters</h1>
      <div style={{ marginBottom: 12, opacity: 0.7 }}>
        Dataset: <code>{datasetId}</code>
      </div>

      <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
        <a href="#/measures">Measures</a>
        <a href="#/charts">Charts</a>
        <a href="#/tables">Tables</a>
        <a href="#/dimensions">Dimensions</a>
      </div>

      <Router datasetId={datasetId} hash={hash} />
    </div>
  )
}

function Router({ datasetId, hash }: { datasetId?: string; hash: string }) {
  const page = (hash.replace('#/', '') || 'measures') as 'measures' | 'charts' | 'tables' | 'dimensions'
  if (page === 'charts') return <ChartsPage datasetId={datasetId} />
  if (page === 'tables') return <TablesPage datasetId={datasetId} />
  if (page === 'dimensions') return <DimensionsPage datasetId={datasetId} />
  return <MeasuresPage datasetId={datasetId} />
}
