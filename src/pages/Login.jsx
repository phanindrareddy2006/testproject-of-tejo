import React, { useState, useContext } from 'react'
import { TextField, Button, Container, Typography } from '@mui/material'
import { AuthContext } from '../context/AuthContext'
import { useNavigate, Link } from 'react-router-dom'


export default function Login() {
const [email, setEmail] = useState('')
const [name, setName] = useState('')
const { login } = useContext(AuthContext)
const navigate = useNavigate()


const handleSubmit = (e) => {
e.preventDefault()
login(email, name)
navigate('/')
}


return (
<Container maxWidth="sm" sx={{ py:4 }}>
<Typography variant="h4" gutterBottom>Login</Typography>
<form onSubmit={handleSubmit}>
<TextField label="Email" fullWidth value={email} onChange={e => setEmail(e.target.value)} margin="normal" required />
<TextField label="Name" fullWidth value={name} onChange={e => setName(e.target.value)} margin="normal" required />
<Button type="submit" variant="contained" sx={{ mt:2 }}>Login</Button>
</form>
<Typography sx={{ mt:2 }}>Don't have an account? <Link to="/signup">Sign up</Link></Typography>
</Container>
)
}