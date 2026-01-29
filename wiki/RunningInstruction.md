# Running Instructions

To set up and run the Copacabana Drive system, follow the steps below based on your environment.

## Network Configuration (For Physical Mobile Devices)
If you are **not** using an emulator and wish to run the app on a physical device, follow these networking steps:

* **Step 1: Find your IP Address**
    * **Windows:** Open Command Prompt and run `ipconfig`. Look for the `IPv4 Address` under **Wireless LAN adapter Wi-Fi**.
    * **Linux/macOS:** Open Terminal and run `ifconfig` or `ip addr`. Look for the `inet` address under your active Wi-Fi interface (usually `en0` or `wlan0`).
* **Step 2: Sync Networks** Ensure both your computer and your mobile device are connected to the **same Wi-Fi network**.
* **Step 3: Update Configuration**
    Open the `docker-compose.yml` file. Go to **line 53** and replace the existing IP in the `REACT_NATIVE_PACKAGER_HOSTNAME` variable with your machine's IP address.

---

## General Execution

* **Deployment:** Run the following command in your terminal to build and start all services:
  ```bash
  docker-compose up --build
  ```

* **Web Version:** Once the containers are running, you can access the web interface at: [http://localhost:3001/]
* **Mobile Version (Expo):** To view the mobile app, scan the generated QR code in your terminal using the **Expo Go** app on your physical device.