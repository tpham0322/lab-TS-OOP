# Inventory Tracker

## Overview

This project is a simple object-oriented inventory tracker built with TypeScript and Vite. It demonstrates object-oriented programming concepts such as inheritance, encapsulation, abstraction, and polymorphism.

The inventory tracker supports both physical and digital products and calculates the appropriate price with tax.

## Features

- Create physical and digital products
- Store product SKU, name, and price
- Calculate tax for physical products
- No tax applied to digital products
- Display formatted product details
- Use getters for weight and file size
- Use inheritance and polymorphism
- Use TypeScript type annotations
- Use modules to organize the project

## Technologies Used

- TypeScript
- Vite
- Node.js
- npm

## Project Structure

    lab-inventory-tracker/
    ├── src/
    │   ├── models/
    │   │   ├── Product.ts
    │   │   ├── PhysicalProduct.ts
    │   │   └── DigitalProduct.ts
    │   ├── utils/
    │   │   └── taxCalculator.ts
    │   ├── main.ts
    │   └── style.css
    ├── index.html
    ├── package.json
    └── tsconfig.json

## Object-Oriented Programming Concepts

### Abstraction

The `Product` class provides the base structure that all products follow.

### Inheritance

`PhysicalProduct` and `DigitalProduct` extend the `Product` class and inherit its properties and methods.

### Encapsulation

Properties such as `weight` and `fileSize` are private and are accessed through getter methods.

### Polymorphism

Physical and digital products can both be stored as `Product` objects while using their own implementation of `getPriceWithTax()`.

## Tax Rules

### Physical Products

Physical products have a 10% tax applied to their price.

Example:

    Price: $1000.00
    Final Price: $1100.00

### Digital Products

Digital products do not have tax applied.

Example:

    Price: $50.00
    Final Price: $50.00

## Installation

Install the project dependencies:

    npm install

## Running the Project

Start the Vite development server:

    npm run dev

Open the local URL provided by Vite in your browser.

The program output can be viewed in the browser Developer Tools Console.

## Build

Create a production build:

    npm run build

## Expected Output

    SKU: P001 | Name: Laptop | Price: $1000.00 | Weight: 2.5 kg
    Final Price: $1100.00
    ------------------------------
    SKU: D001 | Name: Photo Editing Software | Price: $50.00 | File Size: 500 MB
    Final Price: $50.00
    ------------------------------

## Author

Truong Pham
