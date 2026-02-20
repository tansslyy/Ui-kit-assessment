A small React component library built with TypeScript, Vite, and Storybook.
The goal was to create isolated, reusable components without relying on external UI libraries.

## Setup & Running

1.  **Clone the repo:**

    ```bash
    git clone [https://github.com/tansslyy/Ui-kit-assessment.git](https://github.com/tansslyy/Ui-kit-assessment.git)
    cd ui-kit-assessment
    ```

2.  **Install dependencies:**

    ```bash
    npm install
    ```

3.  **Run Storybook:**
    ```bash
    npm run storybook
    ```
    The interface will be available at `http://localhost:6006`.

---

## Components

### 1. Input

A controlled input component that handles different types and states.

- **Functionality:**
  - Supports `text`, `password`, `number`, `email`.
  - Password visibility toggle (custom SVG icons).
  - Clear button appears when input has value.
  - Error state styling.

|                  Default State                   |                  Password & Error                  |
| :----------------------------------------------: | :------------------------------------------------: |
| ![Input Default](./src/assets/input-default.png) | ![Input Password](./src/assets/input-password.png) |

---

### 2. Toast Notification

Feedback component with auto-dismiss logic.

- **Functionality:**
  - 4 types: `success`, `error`, `warning`, `info`.
  - Auto-closes after a specified duration (default is 3000ms).
  - Slide-in animation using CSS keyframes.

|                      Success                      |                    Error                     |
| :-----------------------------------------------: | :------------------------------------------: |
| ![Toast Success](./src/assets/toast-succcess.png) | ![Toast Error](./src/assets/toast-error.png) |

---

### 3. Sidebar Menu

Recursive navigation drawer.

- **Functionality:**
  - Handles nested items (unlimited depth) via recursion.
  - Smooth transition/animation from the right.
  - Backdrop blur effect (overlay) closes the menu on click.

|                       Closed                       |                 Open (Nested)                  |
| :------------------------------------------------: | :--------------------------------------------: |
| ![Sidebar Closed](./src/assets/sidebar-closed.png) | ![Sidebar Open](./src/assets/sidebar-open.png) |

---

## Storybook Overview

General view of the component library in Storybook:

![Storybook UI](./src/assets/storybook-ui.png)
