import React from 'react'
import { Link } from 'react-router-dom'
import { usePets } from '../context/PetsContext'
import PetCard from '../components/PetCard'
import { Typography, Grid, Button, Paper } from '@mui/material'

export default function Home() {
  const { pets } = usePets()
  const featured = pets.slice(0, 3)

  return (
    <div>
      <Paper sx={{ p: 4, mb: 4, bgcolor: '#FFD700', color: 'blue' }}>
        <Typography variant="h4">"Get Love, Get Love</Typography>
        <Typography variant="body1" sx={{ mt: 1 }}>Discover pets full of love,loyalty, and joy_
          your perfect companion is just one click away.
        </Typography>
        <Button component={Link} to="/pets" variant="contained" sx={{ mt: 2, bgcolor: 'white', color: 'primary.main' }}>Adopt Now</Button>
      </Paper>

      <Typography variant="h5" gutterBottom>Looking for Homes!!</Typography>
      <Grid container spacing={2}>
        {featured.map(p => (
          <Grid item xs={12} md={4} key={p.id}>
            <PetCard pet={p} />
          </Grid>
        ))}
      </Grid>
    </div>
  )
}
