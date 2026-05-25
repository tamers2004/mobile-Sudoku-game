Here’s a cleaner and more detailed prompt you can give to an AI agent so it understands the project clearly and implements it properly:

---

Build a modern mobile Sudoku game using **React Native** and **TailwindCSS (NativeWind)**.

### Requirements

#### App Structure

The app should contain at least 2 main screens:

1. **Difficulty Selection Screen**

   * Modern and clean UI
   * User can choose:

     * Easy
     * Medium
     * Hard
   * Each difficulty should generate a Sudoku puzzle with different complexity levels
   * Smooth transitions/animations are preferred

2. **Game Screen**

   * Display a 9x9 Sudoku board
   * Allow users to tap cells and enter numbers
   * Highlight selected cells
   * Prevent editing fixed/default numbers
   * Validate user input
   * Show completion state when puzzle is solved

---

### UI / Design

* The app must look modern, minimal, and polished
* Use responsive mobile-first design
* Use Tailwind classes for styling
* Add subtle animations and clean spacing
* Use a pleasant color palette and rounded UI elements

---

### Tech Stack

* React Native
* NativeWind (TailwindCSS for React Native)
* AsyncStorage / LocalStorage for saving:

  * Current game progress
  * Selected difficulty
  * Best times or stats (optional)

---

### Features

* Generate Sudoku puzzles dynamically
* Save and restore unfinished games automatically
* Restart puzzle option
* New game option
* Timer system (optional but recommended)
* Dark mode support (optional)

---

### Code Quality

* Use reusable components
* Keep clean folder structure
* Use functional components and React hooks
* Separate game logic from UI components
* Write scalable and maintainable code

---

### Suggested Folder Structure

* components/
* screens/
* hooks/
* utils/
* storage/
* styles/

---

### Bonus Features (Optional)

* Hints system
* Mistake counter
* Sound effects
* Animations using Reanimated
* Daily challenge mode
