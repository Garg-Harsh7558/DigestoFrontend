import './App.css'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom';
import Uploadpdf from './components/upload/uploadpdf.jsx';
function App() {
  return <>
  <Router>
    <Routes>
      <Route path="/" element={<Uploadpdf />} />
    </Routes>
  </Router>
  </>
}

export default App
