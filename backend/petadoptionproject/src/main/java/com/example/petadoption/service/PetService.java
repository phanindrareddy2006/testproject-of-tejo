package com.example.petadoption.service;

import com.example.petadoption.model.Pet;
import com.example.petadoption.repository.PetRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PetService {

    @Autowired
    private PetRepository petRepository;

    // Get all pets
    public List<Pet> getAllPets() {
        return petRepository.findAll();
    }

    // Get pet by ID
    public Optional<Pet> getPetById(Long id) {
        return petRepository.findById(id);
    }

    // Add new pet
    public Pet addPet(Pet pet) {
        return petRepository.save(pet);
    }

    // Update pet
    public Pet updatePet(Long id, Pet petDetails) {
        Optional<Pet> optionalPet = petRepository.findById(id);

        if (optionalPet.isPresent()) {
            Pet pet = optionalPet.get();
            pet.setName(petDetails.getName());
            pet.setBreed(petDetails.getBreed());
            pet.setAge(petDetails.getAge());
            pet.setImage(petDetails.getImage());
            return petRepository.save(pet);
        } else {
            return null; // or throw exception
        }
    }

    // Delete pet
    public String deletePet(Long id) {
        if (petRepository.existsById(id)) {
            petRepository.deleteById(id);
            return "Pet deleted successfully!";
        } else {
            return "Pet not found!";
        }
    }
}
