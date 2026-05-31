import {GraphSelector} from "./GraphSelector.tsx";
import {PRESET_GRAPHS} from "../../infrastructure/data/presetGraphs.ts";

const Header = () => {
  return (
    <header className="border-b border-slate-800 px-6 py-4">
      <div className="max-w-screen-xl mx-auto flex items-center justify-between flex-wrap gap-3">
        <h1 className="text-xl font-bold text-white tracking-tight">Волновой алгоритм</h1>
        <GraphSelector graphs={PRESET_GRAPHS}/>
      </div>
    </header>
  );
};

export default Header;