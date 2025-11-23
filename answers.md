# CMPS 1600 Project 2
## Answers

**Name:** Mason Mitchell


Place all written answers from `README.md` here.

**Milestone 1:**

Questions 1-7 are worth 1 points each. Question 8 is worth 8 points

1. Why do we use useState for our email and password variables within our sign in page? 
The useState is used for email and password variables, especially when it comes to managing sign-ons, whilst managing and update values.

2. What is the command to create a next.js project?
The command to make a next.js project is npx create-next-app@latest. 

3. What parameters do the sign in, and create user functions take in firebase?
the firebase sign-in and create user functions take in email/password, Phone number, and authentication both known and anonymous

4. What is the benefit of using tailwind css versus regular css for front end design?
Tailwind css can be developed quicker (quick HTML implementation), more responsiveness, and easy maintanence due to it being directly linked to CSS.

5. Why is there a use client at the top of our landing page? 
The use client calls react hooks, interacts with its browser, and uses third-party libraries. Its at the top of the page so its the first line read.

6. Explain the difference between use server and use client in next.js?
use client runs the code written in the user's browser. Its best for testing UI and browser APIs. 
use server on the other hand is better for database operations, and handling sensitive logic. It also runs on a specified server.

7. What do all the tags in our layout and sign in page htmls mean, and why is their order important?
tags are used to define and discern behaviors of the tsx/js file

8. Please give a brief summary of each of the major technologies. What are they, and how they are important to a website?  4 - Points for each of the 4 summaries 
    - [nextjs]
    the server that our project will be running through. To keep it short, nextjs helps with development and extends React to add dynamics to the pages

    - [react]
    React on the other hand is the base for what everything will be running. Its a front-end Js library, which manages everything we see (i.e UI).
    
    - [firebase]
    The backend aspect of the project. The server managing all the assets, logics, and databases to make sure everything in the background works.

    - [tailwindcss]
    The more efficient version of CSS and is more efficient for dynamic websites. Its similar to Bootstrap in the practice that both can be implemented directly into the HTML.

[nextjs]: https://nextjs.org/docs
[react]: https://react.dev/learn
[firebase]: https://firebase.google.com/docs/auth/web/start
[tailwindcss]: https://tailwindcss.com/docs/styling-with-utility-classes