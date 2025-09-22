import React, { useState, useEffect } from 'react';
import {
  Drawer,
  Button,
  List,
  ListItem,
  ListItemText,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions
} from '@mui/material';
import axios from 'axios';

// Static pets with IDs starting from 100 to avoid conflict
const staticPets = [
  { id: 100, name: 'Rocky', type: 'Dog', age: 3, breed: 'Golden Retriever', description: 'Friendly and active.', image: '/images/dog1.jpg' },
  { id: 101, name: 'Mittens', type: 'Cat', age: 2, breed: 'Siamese', description: 'Calm and affectionate.', image: '/images/cat1.jpg' },
  { id: 102, name: 'Finley', type: 'Fish', age: 1, breed: 'Guppy', description: 'Small, colorful, and lively.', image: '/images/fish3.jpg' },
  { id: 103, name: 'Tweety', type: 'Bird', age: 3, breed: 'Canary', description: 'Sings beautifully.', image: '/images/bird1.jpg' },
];

export default function PetsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('All');
  const [pets, setPets] = useState(staticPets);
  const [selectedPet, setSelectedPet] = useState(null);
  const [adoptFormOpen, setAdoptFormOpen] = useState(false);
  const [adopterName, setAdopterName] = useState('');

  // Fetch pets from backend and merge with static pets
  useEffect(() => {
    axios.get('http://localhost:8088/api/pets')
      .then(res => {
        if (res.data && res.data.length > 0) {
          const lastStaticId = staticPets[staticPets.length - 1].id;
          const fetchedWithIds = res.data.map((pet, index) => ({
            id: lastStaticId + 1 + index, // ensure unique ID
            ...pet
          }));

          setPets([...staticPets, ...fetchedWithIds]);
        }
      })
      .catch(err => console.error("Error fetching pets:", err));
  }, []);

  const filteredPets = selectedType === 'All'
    ? pets
    : pets.filter(pet => pet.type === selectedType);

  const handleAdopt = () => {
    if (!adopterName.trim()) {
      alert("Please enter your name before submitting.");
      return;
    }
    alert(`Thank you ${adopterName}! Your adoption request for ${selectedPet.name} has been submitted.`);
    setPets(pets.filter(p => p.id !== selectedPet.id));
    setAdopterName('');
    setAdoptFormOpen(false);
    setSelectedPet(null);
  };

  return (
    <div>
      <Button variant="contained" sx={{ backgroundColor: '#4CAF50', color: 'white', fontWeight: 'bold', mb: 2 }} onClick={() => setDrawerOpen(true)}>
        Select Category
      </Button>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <List sx={{ width: 200 }}>
          {['All', 'Dog', 'Cat', 'Bird', 'Fish', 'Rabbit', 'Snake'].map(option => (
            <ListItem button key={option} onClick={() => { setSelectedType(option); setDrawerOpen(false); }}>
              <ListItemText primary={option} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      <Grid container spacing={2} sx={{ mt: 2 }}>
        {filteredPets.map(pet => (
          <Grid item xs={12} sm={6} md={4} key={pet.id}>
            <Card onClick={() => setSelectedPet(pet)} sx={{ cursor: 'pointer' }}>
              <CardMedia component="img" height="200" image={pet.image} alt={pet.name} />
              <CardContent>
                <Typography variant="h6">{pet.name}</Typography>
                <Typography>Breed: {pet.breed}</Typography>
                <Typography>Age: {pet.age} years</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {selectedPet && (
        <Dialog open onClose={() => setSelectedPet(null)} maxWidth="sm" fullWidth>
          <DialogTitle>{selectedPet.name} Details</DialogTitle>
          <DialogContent>
            <img src={selectedPet.image} alt={selectedPet.name} style={{ width: '100%', marginBottom: '1rem' }} />
            <Typography>Type: {selectedPet.type}</Typography>
            <Typography>Breed: {selectedPet.breed}</Typography>
            <Typography>Age: {selectedPet.age} years</Typography>
            <Typography>Description: {selectedPet.description || "N/A"}</Typography>
          </DialogContent>
          <DialogActions>
            <Button variant="contained" sx={{ backgroundColor: '#4CAF50', color: 'white' }} onClick={() => setAdoptFormOpen(true)}>
              Adopt Me
            </Button>
            <Button onClick={() => setSelectedPet(null)}>Close</Button>
          </DialogActions>
        </Dialog>
      )}

      {adoptFormOpen && selectedPet && (
        <Dialog open onClose={() => setAdoptFormOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Adoption Questionnaire for {selectedPet.name}</DialogTitle>
          <DialogContent>
            <TextField label="Your Name" fullWidth margin="normal" value={adopterName} onChange={(e) => setAdopterName(e.target.value)} />
            <TextField label="Why do you want to adopt?" fullWidth margin="normal" multiline rows={4} />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleAdopt} variant="contained" sx={{ backgroundColor: '#4CAF50', color: 'white' }}>Submit</Button>
            <Button onClick={() => setAdoptFormOpen(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>
      )}
    </div>
  );
}
