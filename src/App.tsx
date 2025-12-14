import './App.css'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import HomePage from './page/HomePage.tsx';
import UserDetailPage from './page/UserDetailPage.tsx';

function App() {

  return (
    <>
      {/* <style>
      </style> */}

      <BrowserRouter>
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              MyWebsite
            </Link>
            <ul className="nav-menu">
              <li>
                <Link to="/user" className="nav-link">
                  User
                </Link>
              </li>
            </ul>
            {/* <button className="mobile-menu-btn">⬛</button> */}
          </div>
        </nav>
        <Routes>
          <Route path="/user" element={<HomePage/>}/>
          <Route path="/user/:id" element={<UserDetailPage/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App
