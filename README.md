# DrIvE-024
A multi-threaded client-server application designed for file management and compression using **RLE (Run-Length Encoding).**

The project is divided into two main components that communicate via TCP sockets:
1.  **Storage Server (C++):** A high-performance server handling file I/O, RLE compression, and concurrent client connections using a Thread Pool.
2.  **Web Server (Node.js):** A RESTful API server built with the MVC architecture that serves as the application core, managing users, permissions, and metadata while delegating file storage to the C++ server.


## Features
The application supports the following features:

* **File & Folder Management**
Create Text Files: Instantly generate new plain text documents directly within the app.
Create Folders: Organize your workspace by creating custom directories to group related files.
File Uploads: Upload existing files from your local device to the cloud storage.
Delete & Trash: Remove unwanted files and folders to keep your storage clean.
Rename Items: Easily update the names of your files and folders at any time.

* **Viewing & Editing**
Text Editor: Edit the content of your .txt files with a built-in, real-time editor.
File Preview: View text documents and images instantly without needing to download them.

* **Collaboration & Organization**
File Sharing: Share specific files with other users to collaborate efficiently.
Advanced Sorting: Alphabetical: Sort your items from A-Z or Z-A for quick navigation.
Recency: Organize files based on the "Last Modified" date to find your most recent work.


## System Behavior

### Permission Inheritance
Copacabana Drive uses a hierarchical permission model. When a folder is shared, every file and sub-folder within it automatically inherits the same access rights. Any new file created inside a shared folder will immediately become accessible to those with folder-level permissions.

### Smart Removal vs. Deletion
The system distinguishes between owners and collaborators:
Owners: Deleting an item moves it to the Trash, where it can be restored or permanently erased.
Collaborators (Non-Owners): Clicking "delete" does not delete the file from the server. Instead, it triggers a "Hidden" (Unseen) status for that specific user, removing it from their view to keep their dashboard clean without affecting others.

### Restoring "Removed" Items
If a collaborator has removed a shared file from their view and wishes to see it again, the Owner must re-grant permission directly to that specific file.
The owner must use the Add Permission tool on the specific file itself (not the parent folder).
By re-entering the user's email for that specific resource, the system will clear the "Hidden" status and restore the file to the user's "Shared with me" section.


## How to Run

### Prerequisites
* [Docker](https://www.docker.com/) installed on your machine.

### Build and Run the Environment
We use `docker-compose` to orchestrate the Web Server (Node.js), Storage Server (C++), and the React Client.
```bash
# Build and run all containers
docker-compose up --build -d
```
*   **Web Server (Backend API):** `http://localhost:8080`
*   **Storage Server:** `http://localhost:3000` (Internal)
*   **React Client (Frontend):** `http://localhost:3001`

## Screenshots
Watch video of the app:


You can switch to dark mode
![dark mode](/screenshots/dark%20mode.png)

You can add file to favorites
![favoirtes](/screenshots/favoirtes.png)

You can switch between grid and list view
![grid view](/screenshots/grid%20view.png)
![list view](/screenshots/list%20view.png)

You can move between tabs
![home](/screenshots/home.png)

You can sign up and log in
![sign up](/screenshots/signUp.png)
![log in](/screenshots/logIn.png)