import React, { useState } from 'react';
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
  DialogActions,
  MenuItem,
  Select,
  InputLabel,
  FormControl
} from '@mui/material';

// Initial Pets Data
const initialPets = [
  { id: 1, name: 'Rocky', type: 'Dog', age: 3, breed: 'Golden Retriever', description: 'Friendly and active.', image: '/images/dog1.jpg' },
  { id: 2, name: 'Lucky', type: 'Dog', age: 4, breed: 'Bulldog', description: 'Loyal and playful.', image: '/images/dog2.jpg' },
  { id: 3, name: 'Charlie', type: 'Dog', age: 2, breed: 'Beagle', description: 'Curious and energetic.', image: '/images/dog3.jpg' },
  { id: 4, name: 'Cooper', type: 'Dog', age: 5, breed: 'Poodle', description: 'Intelligent and friendly.', image: '/images/dog4.jpg' },
  { id: 5, name: 'Mittens', type: 'Cat', age: 2, breed: 'Siamese', description: 'Calm and affectionate.', image: '/images/cat1.jpg' },
  { id: 6, name: 'Whiskers', type: 'Cat', age: 5, breed: 'Persian', description: 'Cute and friendly.', image: '/images/cat2.jpg' },
  { id: 7, name: 'Luna', type: 'Cat', age: 1, breed: 'Maine Coon', description: 'Playful and social.', image: '/images/cat3.jpg' },
  { id: 8, name: 'Shadow', type: 'Cat', age: 3, breed: 'Bengal', description: 'Active and curious.', image: '/images/cat4.jpg' },
  { id: 9, name: 'Finley', type: 'Fish', age: 1, breed: 'Guppy', description: 'Small, colorful, and lively.', image: '/images/fish3.jpg' },
  { id: 10, name: 'Splash', type: 'Fish', age: 2, breed: 'Neon Tetra', description: 'Bright and energetic swimmer.', image: '/images/fish4.jpg' },
  { id: 11, name: 'Tweety', type: 'Bird', age: 3, breed: 'Canary', description: 'Sings beautifully.', image: '/images/bird1.jpg' },
  { id: 12, name: 'Kiwi', type: 'Bird', age: 2, breed: 'Parakeet', description: 'Playful and colorful.', image: '/images/bird2.jpg' },
  { id: 13, name: 'Kutty', type: 'Rabbit', age: 1, breed: 'Holland Lop', description: 'Playful, cuddly, curious.', image: '/images/rabit1.jpg' },
  { id: 14, name: 'Slither', type: 'Snake', age: 4, breed: 'Corn Snake', description: 'Calm and easy to handle.', image: '/images/snake1.jpg' },
  { id: 15, name: 'Naga', type: 'Snake', age: 3, breed: 'Ball Python', description: 'Non-venomous and friendly.', image: '/images/snake2.jpg' },
];

export default function PetsPage() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedType, setSelectedType] = useState('All');
  const [pets, setPets] = useState(initialPets);
  const [selectedPet, setSelectedPet] = useState(null);
  const [adoptFormOpen, setAdoptFormOpen] = useState(false);
  const [adopterName, setAdopterName] = useState('');
  const [addFormOpen, setAddFormOpen] = useState(false);
  const [newPet, setNewPet] = useState({ name: '', type: '', age: '', breed: '', description: '', image: '' });

  const filteredPets = selectedType === 'All'
    ? pets
    : pets.filter(pet => pet.type === selectedType);

  // Adopt Me Function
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

  // Add Pet Function
  const handleAddPet = () => {
    const { name, type, age, breed, description, image } = newPet;
    if (!name || !type || !age || !breed || !description || !image) {
      alert("Please fill all fields.");
      return;
    }
    const id = pets.length > 0 ? Math.max(...pets.map(p => p.id)) + 1 : 1;
    setPets([...pets, { id, ...newPet }]);
    setNewPet({ name: '', type: '', age: '', breed: '', description: '', image: '' });
    setAddFormOpen(false);
  };

  return (
    <div style={{ padding: '20px', position: 'relative' }}>
      {/* Sidebar Button */}
      <Button
        variant="contained"
        sx={{ backgroundColor: '#4CAF50', color: 'white', fontWeight: 'bold', mb: 2 }}
        onClick={() => setDrawerOpen(true)}
      >
        Select Category
      </Button>

      <Drawer anchor="left" open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <List sx={{ width: 200 }}>
          {['All', 'Dog', 'Cat', 'Bird', 'Fish', 'Rabbit', 'Snake'].map(option => (
            <ListItem
              button
              key={option}
              onClick={() => {
                setSelectedType(option);
                setDrawerOpen(false);
              }}
            >
              <ListItemText primary={option} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Pets Grid */}
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {filteredPets.map(pet => (
          <Grid item xs={12} sm={6} md={4} key={pet.id}>
            <Card
              onClick={() => setSelectedPet(pet)}
              sx={{ cursor: 'pointer' }}
            >
              <CardMedia
                component="img"
                height="200"
                image={pet.image}
                alt={pet.name}
              />
              <CardContent>
                <Typography variant="h6">{pet.name}</Typography>
                <Typography variant="body2">{pet.type}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Floating Add Pet Button */}
      <Button
        variant="contained"
        sx={{
          position: 'fixed',
          bottom: 30,
          right: 30,
          backgroundColor: '#FF9800',
          color: 'white',
          fontWeight: 'bold',
          zIndex: 1000
        }}
        onClick={() => setAddFormOpen(true)}
      >
        + Add Pet
      </Button>

      {/* Pet Details Modal */}
      {selectedPet && (
        <Dialog open={Boolean(selectedPet)} onClose={() => setSelectedPet(null)} maxWidth="sm" fullWidth>
          <DialogTitle>{selectedPet.name} Details</DialogTitle>
          <DialogContent>
            <img src={selectedPet.image} alt={selectedPet.name} style={{ width: '100%', marginBottom: '1rem' }} />
            <Typography>Type: {selectedPet.type}</Typography>
            <Typography>Breed: {selectedPet.breed}</Typography>
            <Typography>Age: {selectedPet.age} years</Typography>
            <Typography>Description: {selectedPet.description}</Typography>
          </DialogContent>
          <DialogActions>
            <Button
              variant="contained"
              sx={{ backgroundColor: '#4CAF50', color: 'white' }}
              onClick={() => setAdoptFormOpen(true)}
            >
              Adopt Me
            </Button>
            <Button onClick={() => setSelectedPet(null)}>Close</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Adoption Form Modal */}
      {adoptFormOpen && (
        <Dialog open={adoptFormOpen} onClose={() => setAdoptFormOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Adoption Questionnaire for {selectedPet.name}</DialogTitle>
          <DialogContent>
            <TextField
              label="Your Name"
              fullWidth
              margin="normal"
              value={adopterName}
              onChange={(e) => setAdopterName(e.target.value)}
            />
            <TextField
              label="Why do you want to adopt?"
              fullWidth
              margin="normal"
              multiline
              rows={4}
            />
          </DialogContent>
          <DialogActions>
            <Button
              onClick={handleAdopt}
              variant="contained"
              sx={{ backgroundColor: '#4CAF50', color: 'white' }}
            >
              Submit
            </Button>
            <Button onClick={() => setAdoptFormOpen(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>
      )}

      {/* Add Pet Form Modal */}
      {addFormOpen && (
        <Dialog open={addFormOpen} onClose={() => setAddFormOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Add New Pet</DialogTitle>
          <DialogContent>
            <TextField
              label="Name"
              fullWidth
              margin="normal"
              value={newPet.name}
              onChange={(e) => setNewPet({ ...newPet, name: e.target.value })}
            />
            <FormControl fullWidth margin="normal">
              <InputLabel>Type</InputLabel>
              <Select
                value={newPet.type}
                label="Type"
                onChange={(e) => setNewPet({ ...newPet, type: e.target.value })}
              >
                <MenuItem value="Dog">Dog</MenuItem>
                <MenuItem value="Cat">Cat</MenuItem>
                <MenuItem value="Bird">Bird</MenuItem>
                <MenuItem value="Fish">Fish</MenuItem>
                <MenuItem value="Rabbit">Rabbit</MenuItem>
                <MenuItem value="Snake">Snake</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Age"
              type="number"
              fullWidth
              margin="normal"
              value={newPet.age}
              onChange={(e) => setNewPet({ ...newPet, age: e.target.value })}
            />
            <TextField
              label="Breed"
              fullWidth
              margin="normal"
              value={newPet.breed}
              onChange={(e) => setNewPet({ ...newPet, breed: e.target.value })}
            />
            <TextField
              label="Description"
              fullWidth
              margin="normal"
              multiline
              rows={3}
              value={newPet.description}
              onChange={(e) => setNewPet({ ...newPet, description: e.target.value })}
            />
            <TextField
              label="Image URL (from public folder, e.g., /images/dog1.jpg)"
              fullWidth
              margin="normal"
              value={newPet.image}
              onChange={(e) => setNewPet({ ...newPet, image: e.target.value })}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleAddPet} variant="contained" sx={{ backgroundColor: '#FF9800', color: 'white' }}>
              Add Pet
            </Button>
            <Button onClick={() => setAddFormOpen(false)}>Cancel</Button>
          </DialogActions>
        </Dialog>
      )}
    </div>
  );
}
