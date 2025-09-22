import React, { useContext } from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Pets from './pages/Pets'
import PetDetails from './pages/PetDetails'
import Favorites from './pages/Favorites'
import About from './pages/About'
import Login from './pages/Login'
import Signup from './pages/Signup'
import { PetsProvider } from './context/PetsContext'
import { AuthProvider, AuthContext } from './context/AuthContext'
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material'
import AddPet from './pages/AddPet'   // ✅ AddPet page

function NavButtons() {
  const { user, logout } = useContext(AuthContext)
  return (
    <>
      <Button component={Link} to="/" color="inherit">Home</Button>
      <Button component={Link} to="/pets" color="inherit">Pets</Button>
      <Button component={Link} to="/favorites" color="inherit">Favorites</Button>
      <Button component={Link} to="/about" color="inherit">About</Button>

      {user ? (
        <>
          {/* ✅ Add Pet button visible only when logged in */}
          <Button
            component={Link}
            to="/add-pet"
            color="inherit"
            sx={{ fontWeight: 'bold' }}
          >
            ➕ Add Pet
          </Button>

          <Typography sx={{ mx: 2 }}>{user.name}</Typography>
          <Button color="inherit" onClick={logout}>Logout</Button>
        </>
      ) : (
        <>
          <Button component={Link} to="/login" color="inherit">Login</Button>
          <Button component={Link} to="/signup" color="inherit">Signup</Button>
        </>
      )}
    </>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <PetsProvider>
        {/* ✅ Background updated with pet-friendly gradient */}
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            background: 'linear-gradient(to bottom right,#E6E6FA)', 
            // beige like fur 🐶 + green like grass 🌱
          }}
        >
          <AppBar position="static" sx={{ background: '#4A90E2' }}>
            <Toolbar>
              <Typography variant="h6" sx={{ flexGrow: 1 }}>PawfectHome</Typography>
              <NavButtons />
            </Toolbar>
          </AppBar>

          <Container sx={{ py: 4, flex: 1 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pets" element={<Pets />} />
              <Route path="/pets/:id" element={<PetDetails />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/about" element={<About />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/add-pet" element={<AddPet />} /> {/* ✅ Add Pet page route */}
            </Routes>
          </Container>

          <footer style={{ padding: '16px', textAlign: 'center', background: '#f5f5f5' }}>
            <Typography variant="body2">
              © {new Date().getFullYear()} PawfectHome 🐕🐈‍⬛🦜🐟🐇. All rights reserved.
            </Typography>
          </footer>
        </div>
      </PetsProvider>
    </AuthProvider>
  )
}
