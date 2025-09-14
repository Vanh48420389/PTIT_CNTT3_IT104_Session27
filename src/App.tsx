import React from 'react'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import Navbar from './components/Exercise01/Navbar'
import Home from './components/Exercise01/Home'
import About from './components/Exercise01/About'
import Contact from './components/Exercise01/Contact'
import ProductList from './components/Exercise02/ProductList'
import ProductDetail from './components/Exercise02/ProductDetail'
import TaskList from './components/Exercise03/TaskList'
import TaskDetail from './components/Exercise03/TaskDetail'
import ProductList04 from './components/Exercise04/ProductList04'
import Detail from './components/Exercise06/Detail'
import Header from './components/Exercise06/Header'
import Product from './components/Exercise06/Product'
import Home07 from './components/Exercise07/Home07'
import About07 from './components/Exercise07/About07'
import NotFound from './components/Exercise07/NotFound'
import Posts from './components/Exercise05/Posts'
import PostDetail from './components/Exercise05/PostDetail'
import BlogLayout from './components/Exercise05/BlogLayout'
export default function App() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: "20px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
      <hr />
      <div>
        <Routes>
          <Route path="/" element={<ProductList />} />
          <Route path="/products/:id" element={<ProductDetail />} />
        </Routes>
      </div>
      <div>
        <Routes>
          <Route path="/" element={<TaskList />} />
          <Route path="/task/:id" element={<TaskDetail />} />
        </Routes>
      </div>
      <div>
        <Routes>
          <Route path="/" element={<ProductList04 />} />
        </Routes>
      </div>
      <div>
          <Routes>
            <Route path="/" element={<BlogLayout />}>
              <Route index element={<Posts />} />
              <Route path="posts/:id" element={<PostDetail />} />
            </Route>
          </Routes>
      </div>
      <div style={{ borderTop: "2px solid black", margin: "20px 0" }}>
        <h2 style={{ textAlign: "center" }}>Exercise 06</h2>
      </div>
      <div>
        
          <Header />
          <Routes>
            <Route path="/" element={<h1>Home Page</h1>} />
            <Route path="/product" element={<Product />} />
            <Route path="/detail" element={<Detail />} />
          </Routes>
        
      </div>
      <div>
        <Routes>
          <Route path="/" element={<Home07 />} />
          <Route path="/about" element={<About07 />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>



    </div>

  )
}
