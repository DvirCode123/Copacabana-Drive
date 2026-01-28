# Project Structure

This document describes the folder structure of the Copacabana Drive project and the responsibility of each major directory.

## Root Directory

`/tests`
`/src`
`/init/db`



### `/init/db`

Contains database initialization scripts used to set up MongoDB collections when the system is first deployed.

* `init-mongo.js` initializes the MongoDB database
* Creates the `driveDB` database
* Defines core collections used by the system:

  * `users` – stores user accounts and authentication-related data
  * `files` – stores metadata about uploaded files
  * `permissions` – manages access control and sharing permissions between users

This folder is primarily used in Docker-based setups to automatically prepare the database environment.

---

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

Responsible for handling file storage operations. This service:

* Compresses files before saving
* Manages persistent storage
* Handles low-level file system interactions

### `/backend/web-server`

Implements the MVC-based server that exposes the main drive functionality. This server:

* Acts as the "Controller" and "Model" in the MVC pattern
* Handles authentication, file operations, and business logic
* Communicates with the storage server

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

### `/app`

Contains the main application pages:

* Sign Up
* Log In
* Layout

These pages orchestrate the application flow and reuse shared components.

### `/assets`

Stores static assets such as:

* Icons
* Images
* Visual signs used throughout the app

### `/components`

Reusable UI components used across multiple screens and features.

### `/hooks`

Custom React hooks that encapsulate shared logic and stateful behavior.

### `/styles`

Centralized stylesheets used to maintain consistent design and theming.

---

## Web Frontend

```
/src/web
```

The web-based version of Copacabana Drive, developed in Assignment 4. It follows the same conceptual design as the mobile application but is implemented using React for the web.

This frontend provides similar functionality to the mobile app, adapted for browser usage.
