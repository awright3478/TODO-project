---TODO PROJECT-- 
    -This project is meant to demonstrate fundamental understanding of frontend concepts (and some small amount of backend handling)

--Tech Stack
-Frontend
    HTML/CSS/Javascript
    LocalStorage for data persistence

HTML Structure
- Input field for new todos
- Button to add todo
- List container for todos
- Each todo has:
  - Checkbox (complete/incomplete)
  - Text display
  - Edit button
  - Delete button
```

CSS Styling
```
- Clean, minimal design
- Hover states
- Completed todos (strikethrough, different color)
- Responsive layout
- Optional: dark mode

JavaScript functionality
- Add todo (capture input, create element, clear input)
- Toggle complete (add/remove class, update data)
- Delete todo (remove element, update data)
- Edit todo (make text editable, save changes)
- LocalStorage (save on every change, load on page load)

Project Structure
    -css
        -style.css - contains styling protocols for main todo page of application
    -js
        -list.js - defines action listeners for functions corresponding to list specific page
        -home.js - defines action listeners for functions correspoding to main page
    -html
        -index.html - Our main html page structure
        -list.html - our list html page structure
