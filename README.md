# Backend Development Fundamentals – Lab 7

**Course:** Backend Development Fundamentals  
**Module:** 07 – Streams  
**Student Name:** Sujal Sharma  
**Roll Number:** 252U1R9152  
**Section:** CSE GEN AI - 2C  

---

## About the Lab

This lab focuses on Node.js Streams and their use in reading, processing, and writing data efficiently.

## Programs

### Question 1: Count Word Occurrences Using Streams
Created a program to count the occurrences of the word `Node` in `document.txt` using a readable stream.

### Question 2: Read File Using Readable Stream
Used `fs.createReadStream()` to read the contents of `research_paper.txt` and display the data in the console.

### Question 3: Read, Transform, and Write Data
Used readable, transform, and writable streams to convert the contents of `research_paper.txt` into uppercase and save the result in `uppercase_output.txt`.

## Technologies Used

- Node.js
- JavaScript
- File System (`fs`) Module
- Streams Module

## Project Structure

```text
Backend Lab 7/
│
├── count_word/
│   ├── index.js
│   └── document.txt
│
├── read_large_file/
│   ├── index.js
│   └── research_paper.txt
│
├── write_stream/
│   ├── index.js
│   ├── research_paper.txt
│   └── uppercase_output.txt
│
├── screenshots/
│   ├── q1-question.png
│   ├── q1-output.png
│   ├── q2-question.png
│   ├── q2-output.png
│   ├── q3-question.png
│   └── q3-output.png
│
└── README.md
```

## Screenshots

### Question 1
![Q1 Question](screenshots/q1-question.png)

![Q1 Output](screenshots/q1-output.png)

### Question 2
![Q2 Question](screenshots/q2-question.png)

![Q2 Output](screenshots/q2-output.png)

### Question 3
![Q3 Question](screenshots/q3-question.png)

![Q3 Output](screenshots/q3-output.png)

## Conclusion

Through this lab, I learned how to use readable, writable, and transform streams in Node.js. I also understood how streams help read, process, and write data efficiently.

---

**GitHub Repository:** Backend Development Fundamentals Lab 7