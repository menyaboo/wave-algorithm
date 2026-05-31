import {GraphProvider} from './context/GraphContext'
import {WaveProvider} from './context/WaveContext'
import {MainPage} from "./pages/MainPage.tsx";

export default function App() {
  return (
    <GraphProvider>
      <WaveProvider>
        <MainPage/>
      </WaveProvider>
    </GraphProvider>
  )
}