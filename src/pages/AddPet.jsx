import React, { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import axios from "axios";

export default function AddPet() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    breed: "",
    image: "", // Base64 string for image
    reasonForAdoption: "",
  });

  // Handle text inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8088/api/pets", {
        name: formData.name,
        age: parseFloat(formData.age), // backend expects double
        breed: formData.breed,
        image: formData.image,
        reasonForAdoption: formData.reasonForAdoption,
      });
      console.log("Pet saved:", response.data);
      alert("Pet added successfully! 🎉");
      // Reset form
      setFormData({
        name: "",
        age: "",
        breed: "",
        image: "",
        reasonForAdoption: "",
      });
    } catch (error) {
      console.error("Error saving pet:", error);
      alert("Failed to save pet. Try again!");
    }
  };

  return (
    <Box
      sx={{
        maxWidth: 500,
        mx: "auto",
        mt: 5,
        p: 3,
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: 2,
      }}
    >
      <Typography variant="h5" gutterBottom>
        🐾 Add a Pet for Adoption
      </Typography>
      <form onSubmit={handleSubmit}>
        {/* 1. Name of the Pet */}
        <TextField
          fullWidth
          label="Name of the Pet"
          name="name"
          value={formData.name}
          onChange={handleChange}
          margin="normal"
          required
        />

        {/* 2. Age */}
        <TextField
          fullWidth
          label="Age"
          name="age"
          value={formData.age}
          onChange={handleChange}
          margin="normal"
          required
        />

        {/* 3. Breed */}
        <TextField
          fullWidth
          label="Breed"
          name="breed"
          value={formData.breed}
          onChange={handleChange}
          margin="normal"
          required
        />

        {/* 4. Reason for Adoption */}
        <TextField
          fullWidth
          label="Reason for Adoption"
          name="reasonForAdoption"
          value={formData.reasonForAdoption}
          onChange={handleChange}
          margin="normal"
        />

        {/* 5. Pet Image Upload */}
        <Button variant="outlined" component="label" sx={{ mt: 2 }}>
          Upload Pet Image
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                  setFormData({ ...formData, image: reader.result });
                };
                reader.readAsDataURL(file);
              }
            }}
          />
        </Button>

        {/* Preview uploaded image */}
        {formData.image && (
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <img
              src={formData.image}
              alt="Pet Preview"
              style={{
                width: "100%",
                maxHeight: "250px",
                borderRadius: "8px",
                objectFit: "cover",
              }}
            />
          </Box>
        )}

        <Button
          type="submit"
          variant="contained"
          color="primary"
          sx={{ mt: 2 }}
        >
          Submit
        </Button>
      </form>
    </Box>
  );
}
