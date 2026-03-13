# LAB MST Viva Preparation (Question 2 Only)

## Quick Project Details
- Root folder: lab-mst with one project question-2-users-api.
- Tech stack: React + Vite + Hooks (useState, useEffect).
- Purpose: Fetch users and show Name + Email in UI.
- API used: https://jsonplaceholder.typicode.com/users
- Run: npm install, then npm run dev.
- Build check: npm run build passed.

## 30-Second Intro
I implemented Question 2 of Lab MST using React and useEffect for API calls.
I fetch users from JSONPlaceholder, store state, handle loading and error, and render name/email list.

---

## Viva Q&A (Max 2 Lines Each)

Q1. What is your lab task?
A1. Fetch user data from API and display Name and Email in React.

Q2. Which Hook is main in this question?
A2. useEffect, because API call is a side effect after component mount.

Q3. Why use useState here?
A3. To store users data, loading status, and error message.

Q4. Which API endpoint did you use?
A4. https://jsonplaceholder.typicode.com/users

Q5. Where is API call written?
A5. Inside useEffect in Users component as an async fetch function.

Q6. Why dependency array is empty []?
A6. So fetch runs only once on initial render.

Q7. Why check response.ok?
A7. To catch HTTP errors before parsing JSON response.

Q8. How do you show loading state?
A8. If loading is true, UI shows loading message/panel.

Q9. How do you show error state?
A9. If error exists, UI shows error message instead of list.

Q10. How do you render fetched users?
A10. Using users.map() to create list cards for each user.

Q11. Why key is used in map?
A11. key helps React identify list items efficiently during updates.

Q12. Which fields are displayed from API?
A12. user.name and user.email.

Q13. What if fetch fails?
A13. catch block sets error state and UI shows failure message.

Q14. What is component flow?
A14. Mount -> useEffect fetch -> setState -> re-render with data.

Q15. What is re-render in this app?
A15. UI updates when loading/error/users state changes.

Q16. Why keep API logic in component?
A16. For this small lab task, it is simple and easy to explain.

Q17. How can code be improved?
A17. Move API logic to service file and add retry button.

Q18. Any UI improvements you made?
A18. I designed a modern card layout with responsive and polished styling.

Q19. How did you verify project correctness?
A19. I ran npm run dev and npm run build successfully.

Q20. What is your key learning?
A20. Managing side effects and async data safely in React components.

---

## Rapid-Fire Lines
Q21. What is side effect?
A21. Any operation outside render, like API call or timer.

Q22. State vs props?
A22. State is internal mutable data, props are external read-only input.

Q23. What is SPA behavior?
A23. Page updates dynamically without full browser reload.

Q24. Why functional components?
A24. Cleaner code and direct Hook support.

Q25. One line summary of your work?
A25. Built a React API-fetch users list with loading/error handling and improved UI.

---

## Last-Minute Viva Tips
- Explain in order: main.jsx -> App.jsx -> Users.jsx.
- Say hook purpose first, then logic in one sentence.
- Mention loading, error, success states clearly.
- If stuck, explain lifecycle flow and state updates.
