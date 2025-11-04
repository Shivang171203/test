```mermaid
graph TD
    A[Todo App] --> B[Frontend - React]
    A --> C[Backend - Node.js/Express]
    A --> D[Database - MongoDB]

    B --> B1[src/]
    B --> B2[public/]
    B --> B3[package.json]
    B --> B4[vite.config.js]

    B1 --> B11[components/]
    B1 --> B12[App.jsx]
    B1 --> B13[App.css]
    B1 --> B14[main.jsx]
    B1 --> B15[index.css]

    C --> C1[models/]
    C --> C2[routes/]
    C --> C3[scripts/]
    C --> C4[server.js]
    C --> C5[package.json]
    C --> C6[.env]

    C1 --> C11[Todo.js]
    C2 --> C21[todos.js]
    C3 --> C31[create-indexes.js]
    C3 --> C32[seed-data.js]
    C3 --> C33[test-api.js]

    D --> D1[Todos Collection]
```
