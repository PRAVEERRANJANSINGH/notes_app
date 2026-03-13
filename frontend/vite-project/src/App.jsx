import toast, { Toaster } from "react-hot-toast";
import { Routes, Route } from "react-router-dom";
import HomePages from "./pages/HomePages";
import NoteDetail from "./pages/NoteDetail";
import CreatePage from "./pages/CreatePage";


function App() {
  return (
    <div data-theme=
    "forest">
     
   <Toaster /> 

  <button onClick={() => toast.success("It works!")}>Test</button>
  


      <Routes>
        <Route path="/" element={<HomePages />} />
        <Route path="/note/:id" element={<NoteDetail />} />
        <Route path="/create" element={<CreatePage />} />
      </Routes>

          
    </div>
  );
}

export default App;
