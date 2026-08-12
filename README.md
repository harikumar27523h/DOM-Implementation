# DOM Implementation

## 📌 Project Overview

This project is a simple interactive webpage created using **HTML, CSS, and JavaScript**.

The main purpose of this assignment is to practice **DOM (Document Object Model) manipulation** and JavaScript event handling.

## 🚀 Features

- Displays a greeting message with **"Hello"** initially.
- Contains four boxes:
  - Red
  - Blue
  - Green
  - Yellow
- Clicking a box changes its background color.
- Contains an input field to enter the user's name.
- Clicking the **Greet Me** button changes the greeting to:
  - `Hello, [name]`
- Includes basic styling using CSS.

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- DOM Manipulation

## 📂 Project Structure

```text
Assignment-3/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## 💡 How It Works

JavaScript uses DOM methods such as `getElementById()` to access HTML elements.

The `addEventListener()` method is used to detect button and box clicks.

For example:

```javascript
element.addEventListener("click", function () {
    // action
});
```

The greeting is changed using:

```javascript
greeting.textContent = "Hello, " + name;
```

The box color is changed using:

```javascript
box.style.backgroundColor = "red";
```

## ▶️ How to Run

1. Download or clone the project.
2. Open the project folder in VS Code.
3. Open `index.html` in your browser.
4. Enter your name and click **Greet Me**.
5. Click the color boxes to change their background colors.

## 🎯 Learning Objective

Through this assignment, I practiced:

- DOM selection
- DOM manipulation
- Event listeners
- User input handling
- Changing CSS using JavaScript
- Basic JavaScript functions and conditions

## 👨‍💻 Author

**Hariom Kumar**