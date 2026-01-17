#ifndef SERVERAPP_H
#define SERVERAPP_H

#include "SocketFactory.h"
#include "IClientHandler.h"
#include "IManager.h"

#include <netinet/in.h>
#include <unistd.h>
#include <sys/socket.h>
#include <arpa/inet.h>

class ServerApp {
private:
    // Server configuration
    int port;
    int listenBacklog;

    // Factory to create sockets
    SocketFactory* socketFactory;

    // Client handler to process client requests
    IClientHandler* clientHandler;
    IManager* manager;

public:
    ServerApp(int port, int listenBacklog, SocketFactory* socketFactory, IClientHandler* clientHandler, IManager* manager);
    void run();
};

#endif