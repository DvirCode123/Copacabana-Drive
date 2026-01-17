#include "ServerApp.h"

ServerApp::ServerApp(int port, int listenBacklog, SocketFactory* socketFactory, IClientHandler* clientHandler, IManager* manager)
: port(port), listenBacklog(listenBacklog), socketFactory(socketFactory), clientHandler(clientHandler), manager(manager) {}

void ServerApp::run() {
    // Create listener socket using the SocketFactory
    int listenerSocket = socketFactory->createListenerSocket(port, listenBacklog);
    if (listenerSocket < 0) {
        return;
    }
    // Main server loop to accept and handle client connections
    while (true) {
        // Accept a new client connection
        struct sockaddr_in clientAddr;
        socklen_t clientLen = sizeof(clientAddr);
        int clientSocket = accept(listenerSocket, (struct sockaddr*)&clientAddr, &clientLen);

        if (clientSocket < 0) {
            continue;
        }

        // Create input and output sockets for the client
        IInput* input = socketFactory->createInputSocket(clientSocket);
        IOutput* output = socketFactory->createOutputSocket(clientSocket);

        // Assuming commandsMap is defined and populated elsewhere
        clientHandler->handleClient(input, output, manager);
    }
}