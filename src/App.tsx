import './App.css'
import { BrowserRouter as Router, Routes,Route } from 'react-router'
import { CommentList } from './pages/CommentList'
import { AddComment } from './pages/AddComment'
import { FavoriteComment } from './pages/FavoriteComments'
import { EditComments } from './pages/EditComment'


function App() {
  

  return (
    <>
    <Router>
      <Routes>
        <Route path='/'element={<CommentList />} />
         <Route path='/add'element={<AddComment />} />
        <Route path='/favorites' element={<FavoriteComment />} />
        <Route path='/edit/:id' element={<EditComments/>} />
      </Routes>
    </Router>
    </>
  )
}

export default App