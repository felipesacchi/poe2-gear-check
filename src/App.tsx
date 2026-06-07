import { Header } from './components/Header'
import { EquipmentPanel } from './components/EquipmentPanel'
import { ResistanceSummary } from './components/ResistanceSummary'
import { useResistanceState } from './hooks/useResistanceState'

function App() {
  const { state, totals, updateResistance } = useResistanceState()

  return (
    <div className="mx-auto min-h-screen max-w-5xl bg-neutral-950 p-4 text-neutral-100 sm:p-8">
      <Header />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <EquipmentPanel state={state} onResistanceChange={updateResistance} />
        <ResistanceSummary totals={totals} />
      </div>
    </div>
  )
}

export default App
