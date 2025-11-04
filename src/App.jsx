

import { Link, Outlet } from 'react-router'
import Navbar from './components/Navbar'
import './index.css'
import { useEffect, useState } from 'react'
import BlogContext from './components/BlogContext'
import TopNav from './components/TopNav'

function App() {
  
  function sortdata(arr) {
    const newArr = [...arr].sort((a, b) => b.views - a.views) 
    return newArr

  }
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null)
  const [catg, setCatg] = useState([])

  useEffect(() => {
    fetch('/data.json').then(res => {
      if (!res.ok) {
        throw new Error('something went wrong')
      }
      return res.json()
    }
    ).then(res => setData(sortdata(res))).catch(err => setError(err)).finally(() => setLoading(false))

    fetch('/category.json').then(res => res.json()).then(res => setCatg(res))
  }, [])


  return (
    <>
      <TopNav/>
      <Navbar />
      <BlogContext value={{ data, loading, error ,catg}}>
        <Outlet />
      </BlogContext>
    </>
  )
}

export default App
