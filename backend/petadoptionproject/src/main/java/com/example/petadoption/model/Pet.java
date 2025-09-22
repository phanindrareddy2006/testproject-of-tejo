package com.example.petadoption.model;

import jakarta.persistence.*;

@Entity
@Table(name = "pets")  // Optional, gives your DB table a clear name
public class Pet {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;

    private String breed;

    private double age; // age can be decimal (2.5 in your form)

    private String image;

    @Column(name = "reason_for_adoption")
    private String reasonForAdoption;

    // --- Constructors ---
    public Pet() {}

    public Pet(String name, String breed, double age, String image, String reasonForAdoption) {
        this.name = name;
        this.breed = breed;
        this.age = age;
        this.image = image;
        this.reasonForAdoption = reasonForAdoption;
    }

    // --- Getters and Setters ---
    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getBreed() {
        return breed;
    }

    public void setBreed(String breed) {
        this.breed = breed;
    }

    public double getAge() {
        return age;
    }

    public void setAge(double age) {
        this.age = age;
    }

    public String getImage() {
        return image;
    }

    public void setImage(String image) {
        this.image = image;
    }

    public String getReasonForAdoption() {
        return reasonForAdoption;
    }

    public void setReasonForAdoption(String reasonForAdoption) {
        this.reasonForAdoption = reasonForAdoption;
    }
}
