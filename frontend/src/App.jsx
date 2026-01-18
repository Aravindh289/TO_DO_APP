import './App.css'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage.jsx'
import CreatePage from './pages/CreatePage.jsx'
import NoteDetailPage from './pages/NoteDetailPage.jsx'
import toast from 'react-hot-toast';

function App() {

  return (
    <>
       {/* styled using tailwind css
       <button onClick={()=> toast.success("Success!")} className="text-black p-4 bg-gray-500 rounded-md">Click Mee</button> */}
       {/* styled using daisy ui
       <button onClick={()=> toast.success("Success!")} className = "btn btn-outline">Click Mee</button> */}
       <div className="relative h-full w-full">
        <div className="absolute inset-0 -z-10 h-full w-full items-center px-5 py-24 [background:radial-gradient(125%_125%_at_50%_10%,#000_60%,#00FF9D40_100%)]" />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/create" element={<CreatePage />} />
            <Route path="/note/:id" element={<NoteDetailPage />} />
          </Routes>
        </div>
    </>
  )
}

export default App
