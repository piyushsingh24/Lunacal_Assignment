import './App.css'

import RightSidebar from './RightSideBar.jsx'

function App() {
  return (
    <div className="max-h-full flex items-center justify-center bg-[#0b0b0b] p-8 ">

          {/* Left empty pane */}
          <div className="w-1/2 pr-6">
            <div className="h-full rounded-xl bg-transparent" />
          </div>

          {/* Right content pane */}
          <div className="w-1/2 pl-6">
            <RightSidebar />
          </div>
        
    </div>
  )
}

export default App
