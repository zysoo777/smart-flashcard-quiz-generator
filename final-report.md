# Final Project Report

## Project Summary
This project is a Smart Flashcard & Quiz Generator that helps students study more effectively by automatically generating summaries, flashcards, and quizzes from their notes.

## Diagrams
ERD:

![ERD](images/erd.jpg)

System Design:

![System Design](images/system-design.png)

## Demo
You can watch the demo video here: [Demo video on YouTube](https://www.youtube.com/watch?v=Hew_SQxM87k)

## What I Learned
1. I learned how to connect frontend and backend systems.
2. I learned how to use AI APIs to generate useful content.
3. I improved my debugging and problem-solving skills.

## AI Integration
This project uses the Claude API to analyze user notes and generate six flashcards, five multiple-choice quiz questions, and a short summary in structured JSON format.

## How I Used AI
I used an AI API to process user notes and return structured JSON data that includes flashcards and quizzes.

## Why This Project Is Interesting
This project is interesting to me because it helps students study more efficiently and saves time by automating the learning process.

## System Design Considerations

### Failover
This project does not include a full failover system. If the AI API request fails, the app shows an error and the user can try again.

### Performance
This project performs well for normal note inputs, but response time depends partly on the external AI API.

### Scaling
This project is a single-user local application, so scaling was not a major focus.

### Authentication
Authentication is not implemented because this project was designed as a personal local study tool.

### Concurrency
This project uses Express, which can handle multiple requests asynchronously, but concurrency was not a major focus of the project.

## Technical Notes  

| Category | Description |
|----------|------------|
| Frontend | React with Vite |
| Backend | Node.js with Express |
| Database | SQLite (better-sqlite3) |
| AI | Anthropic Claude API |
| Authentication | Not implemented (personal local app) |
| Scaling | Not applicable (single-user application) |
| Concurrency | Handled by Express asynchronous processing |