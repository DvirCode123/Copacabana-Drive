#  Copacabana Drive (DrIvE-024)

Copacabana Drive is a high-performance, multi-threaded cloud storage solution. It enables users to store, manage, and compress files using **RLE (Run-Length Encoding)** across both Web and Mobile platforms.

---

##  Overview
The system is built as a modular client-server application:
1. **Storage Server (C++):** A high-performance engine handling file I/O and RLE compression. It uses a **Thread Pool** to manage concurrent client connections via TCP sockets.
2. **Web Server (Node.js):** A RESTful API following **MVC architecture**. It manages users, permissions, and metadata, orchestrating the communication between the frontend and the C++ storage.

---

##  Features

###  File & Folder Management
* **Create & Organize:** Generate text files and custom folders directly in the app.
* **Upload & Rename:** Upload local files and easily rename items.
* **Smart Deletion:** Comprehensive "Trash" system for owners and "Hidden" status for collaborators.

###  Viewing & Editing
* **In-App Editor:** Edit `.txt` files created within the app in real-time with a built-in text editor.
* **Instant Preview:** View `.txt` and images instantly without downloading.

###  Collaboration & UI
* **Hierarchical Permissions:** Shared folders automatically grant permissions to all sub-items.
* **Advanced Sorting:** Sort by Alphabetical order or Recency (Last Modified).
* **Flexible UI:** Toggle between **Dark Mode**, and **Grid/List views**.

---

##  How to Run

### 1. Prerequisites
* [Docker]installed and running.
* **For Mobile:** [Expo Go] installed on your physical device.

### 2. Network Configuration (For Physical Mobile Devices)
*If you are using an emulator, you can skip this step.*
1. **Find your IP Address:** - **Windows:** Run `ipconfig` (Look for `IPv4 Address` under Wi-Fi).
   - **Linux/Mac:** Run `ifconfig` or `ip addr`.
2. **Update Config:** Open `docker-compose.yml`, go to **line 53**, and replace the IP in `REACT_NATIVE_PACKAGER_HOSTNAME` with your machine's IP.
3. **Connect:** Ensure your phone and computer are on the **same Wi-Fi network**.

### 3. Build and Launch
Run the following command in your terminal:
```bash
docker-compose up --build
```

### 4. Accessing the Application

* **Web Client:** Access the web interface at [http://localhost:3001](http://localhost:3001).
* **Mobile (Expo):** To run the mobile app, scan the QR code that appears in your terminal using the **Expo Go** app on your physical device.

---

## Screenshots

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