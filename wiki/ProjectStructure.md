# Project Structure

This document describes the folder structure of the **Copacabana Drive** project and the responsibility of each major directory.

---

## Root Directory

* `/tests`
* `/src`
* `/init/db`

### `/init/db`
Contains database initialization scripts used to set up MongoDB collections when the system is first deployed.
* `init-mongo.js`: Initializes the MongoDB database.
* Creates the `driveDB` database.
* Defines core collections used by the system:
    * `users` – stores user accounts and authentication-related data.
    * `files` – stores metadata about uploaded files.
    * `permissions` – manages access control and sharing permissions between users.

> This folder is primarily used in Docker-based setups to automatically prepare the database environment.

### `/tests`
Contains tests for the base functionality developed in Assignments 1 and 2. These tests ensure that core logic and previously implemented features continue to work as expected.

---

## `/src`
The main source directory containing backend and frontend code.

```
/src
  /backend
  /frontend
  /web
```
---

## Backend

```
/src/backend
  /storage-server
  /web-server
```

### `/backend/storage-server`

This service is implemented in **C++** and is responsible for high-performance physical file management and storage. It utilizes **multi-threading** to handle concurrent CRUD operations efficiently.

* **`/client`**: Acts as a client simulation for the C++ server, facilitating the interaction and testing of the storage logic.
* **`/io`**: Handles **Socket-based communication** between the C++ server and external entities (primarily the Web Server). It also manages system logging and console output (Standard I/O).
* **`/server`**: The core engine of the storage service, containing:
    * **`commands/`**: Implementation of the command-pattern logic that executes the actual server operations.
    * **`compress/`**: Logic for **compressing and decompressing** file data before it is saved to the disk.

**Key Responsibilities:**
* **Actual Data Storage**: While the Web Server (Node.js/MongoDB) manages metadata, this C++ server is responsible for storing the **actual content** of the files.
* **CRUD Operations**: Handles creating, reading, updating, and deleting physical files using threads for high concurrency.
* **Inter-Server Communication**: Communicates with the Web Server via sockets to receive file data and return stored content when requested.


### `/backend/web-server`

This is the main API gateway, implemented as an **MVC-based** server. It manages the application's business logic, user authentication, and file metadata.

* **`/controllers`**: Contains the logic for handling incoming requests and returning appropriate responses to the client.
* **`/models`**: Defines the data schemas and interacts directly with **MongoDB** to manage persistent data.
* **`/routes`**: Maps the API endpoints (URLs) to their corresponding controller functions.
* **`/services`**: Encapsulates complex business logic and reusable functions to keep controllers clean and focused.
* **`/utils`**: Contains general helper functions and utility scripts used throughout the server.
* **`/validations`**: Handles request data validation to ensure integrity and security before processing.
* **`app.js`**: The main entry point that initializes the server and connects the various middlewares and routes.

** Key Responsibilities:**
* **Metadata Management**: Stores and manages information about users and files (names, paths, permissions) in MongoDB.
* **Security & Auth**: Handles user registration, login, and access control using the validations and middleware layers.
* **Orchestration**: Acts as a bridge between the frontend and the **Storage Server**. When a file operation is requested, the Web Server updates the metadata in the DB and coordinates the raw data transfer with the C++ Storage Server via sockets.

---

## Frontend (Mobile)

```
/src/frontend/application/copacabana-drive
  /app
  /assets
  /components
  /hooks
  /styles
```

### `/src/frontend/application/copacabana-drive` (Mobile)

This is the mobile frontend of the application, built to handle user interaction and file management on the go. It utilizes a modular structure to ensure scalability and ease of maintenance.

* **`/app`**: Contains the main application pages, such as Sign Up, Log In, and Layout, which orchestrate the overall application flow.
* **`/assets`**: Stores static assets including icons, images, and visual signs used throughout the application's UI.
* **`/components`**: Houses UI components that are used on screens.
* **`/hooks`**: Contains custom React hooks that encapsulate shared logic and stateful behavior, keeping components clean.
* **`/styles`**: Centralized stylesheets used to maintain consistent design tokens, themes, and global styling rules.

**Key Responsibilities:**
* **User Interface**: Provides an intuitive and responsive experience for users to interact with their stored data.
* **State Management**: Handles local and global application states, ensuring real-time feedback during file operations.
* **API Integration**: Communicates with the Web Server to fetch data and perform file action.

---

This frontend provides similar functionality to the mobile app, adapted for browser usage.
