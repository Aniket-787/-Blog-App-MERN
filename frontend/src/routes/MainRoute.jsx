import React from 'react'
import {Routes,Route} from "react-router-dom"
import Home from '../pages/Home'
import Write from '../pages/Write'
import Profile from '../pages/Profile'
import Work from '../pages/Work'
import Single from '../pages/Single'
import Login from '../pages/Login'
import Register from '../pages/Register'
import SearchResult from '../pages/SearchResult'
const MainRoute = () => {
  return (
    <Routes>
        <Route path='/blog/' element={<Home/>} />
        <Route path='/blog/write' element={<Write/>} />
        <Route path='/blog/profile' element={<Profile/>} />
        <Route path='/blog/work' element={<Work/>} />
        <Route path='/blog/coin/:id' element={<Single/>} />
        <Route path='/blog/search/tags' element={<SearchResult/>} />
        <Route path='/blog/login' element={<Login/>} />
        <Route path='/blog/register' element={<Register/>} />
    </Routes>
  )
}

export default MainRoute