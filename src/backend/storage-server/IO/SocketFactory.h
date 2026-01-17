#ifndef SOCKETFACTORY_H
#define SOCKETFACTORY_H

#include <sys/socket.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <iostream>
#include <stdio.h>
#include <unistd.h>
#include <string.h>
#include <netdb.h>

#include "IInput.h"
#include "IOutput.h"
#include "SocketInput.h"
#include "SocketOutput.h"


class SocketFactory {
public:
    // Factory method to create a socket
    int createListenerSocket(int port, int listenBacklog);
    int createClientSocket(std::string ip_address, int port_no);

    // Factory method to create a client socket
    IInput* createInputSocket(int socketFd);
    IOutput* createOutputSocket(int socketFd);

    // Destructor
    ~SocketFactory() = default;


};

#endif