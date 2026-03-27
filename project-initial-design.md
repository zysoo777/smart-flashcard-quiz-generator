# Project Initial Design

## 1. Project Summary

My project is an AI Study Helper that helps students turn their notes into flashcards and quizzes. 
The goal is to make studying faster and more efficient. 
Users can enter notes, generate study materials with AI, save them, and review them later.

![Project Flow](images/project-flow.png)

## 2. Project Purpose and Goals

The purpose of this project is to help students study more efficiently with AI. 
Many students spend too much time making study materials by hand. 
This project will let users paste notes and automatically create flashcards and quizzes.

My goals are:
- build a simple frontend for note input and study review
- connect the app to an AI tool for flashcard and quiz generation
- save flashcards and quizzes in a database
- allow users to review saved study sets later

## 3. Initial ERD

This ERD shows the main data my project may use, including users, study sets, flashcards, quizzes, and quiz questions.

![ERD](images/erd.jpg)

## 4. Rough System Design Diagram

This diagram shows the basic technology structure of my project. 
The user will interact with the frontend to enter notes and review study materials. 
The frontend will send requests to the backend. 
The backend will connect to an AI tool to generate flashcards and quizzes, and it will also save and load data from the database.

![System Design](images/system-design.png)

## 5. Initial Daily Goals

### March 26
Plan the project structure and finish the initial design.

### March 27
Set up the frontend and create the basic user interface.

### March 28
Set up the backend and connect it to the frontend.

### March 29
Add AI flashcard generation.

### March 30
Add AI quiz generation.

### March 31
Connect the database and save study sets.

### April 1
Add review features for saved flashcards and quizzes.

### April 2
Improve the design, test the project, and fix bugs.