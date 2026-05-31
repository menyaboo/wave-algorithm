import {useGraphContext} from "../context/GraphContext.tsx";
import Header from "../components/Header.tsx";
import {InfoPanel} from "../components/InfoPanel.tsx";
import {NodeSelector} from "../components/NodeSelector.tsx";
import {GridGraphView} from "../components/GridGraphView.tsx";
import {NetworkGraphView} from "../components/NetworkGraphView.tsx";
import {ResultBanner} from "../components/ResultBanner.tsx";
import {ControlPanel} from "../components/ControlPanel.tsx";
import {StatsPanel} from "../components/StatsPanel.tsx";
import {WaveTrace} from "../features/stats/WaveTrace.tsx";

export function MainPage() {
  const {graph} = useGraphContext()

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100">
      <Header/>

      <main className="max-w-screen-xl mx-auto px-4 py-6 space-y-5">
        <InfoPanel/>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-5">
          {/* Canvas */}
          <div className="space-y-3">
            <NodeSelector/>

            <div
              className="bg-slate-800 rounded-xl p-3 overflow-hidden flex items-center justify-center"
              style={{minHeight: 420}}
            >
              {graph.type === 'grid' ? <GridGraphView/> : <NetworkGraphView/>}
            </div>

            <ResultBanner/>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <ControlPanel/>
            <StatsPanel/>
          </div>
        </div>

        <WaveTrace/>
      </main>
    </div>
  )
}

