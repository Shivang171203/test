```mermaid
graph TD
    A[Client Browser] --> B[React Frontend]
    B --> C[Express Backend]
    C --> D[MongoDB Database]

    subgraph Frontend
        B
    end

    subgraph Backend
        C
    end

    subgraph Database
        D
    end

    C --> E[RESTful API]
    E --> F[Todo Routes]
    F --> G[Todo Model]
    G --> D

    B --> H[HTTP Requests]
    H --> E
```
