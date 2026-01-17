#include "SocketFactory.h"

int SocketFactory::createListenerSocket(int port, int listenBacklog) {
    // Create a TCP socket
    int sockfd = socket(AF_INET, SOCK_STREAM, 0);

    if(sockfd < 0) {
        return -1;
    }

    // Set up the server address structure
    struct sockaddr_in serverAddr;
    serverAddr.sin_family = AF_INET;
    serverAddr.sin_addr.s_addr = INADDR_ANY;
    serverAddr.sin_port = htons(port);

    // Bind the socket to the specified port
    if(bind(sockfd, (struct sockaddr*)&serverAddr, sizeof(serverAddr)) < 0) {
        close(sockfd);
        return -1;
    }

    // Start listening for incoming connections
    if(listen(sockfd, listenBacklog) < 0) {
        close(sockfd);
        return -1;
    }

    return sockfd;
}

IInput* SocketFactory::createInputSocket(int socketFd) {
    return new SocketInput(socketFd);
}

IOutput* SocketFactory::createOutputSocket(int socketFd) {
    return new SocketOutput(socketFd);
}

int SocketFactory::createClientSocket(std::string ip_address, int port_no) {
        int sock = socket(AF_INET, SOCK_STREAM, 0);
    
    if (sock < 0)
    {
        return -1;
    }

    struct sockaddr_in sin;
    memset(&sin, 0, sizeof(sin));
    sin.sin_family = AF_INET;
    sin.sin_addr.s_addr = inet_addr(ip_address.c_str());
    sin.sin_port = htons(port_no);

    struct hostent *server = gethostbyname(ip_address.c_str());
    if (server == NULL) {
        if ((sin.sin_addr.s_addr = inet_addr(ip_address.c_str())) == INADDR_NONE) {
             std::cerr << "Error: No such host " << ip_address << std::endl;
             close(sock);
             return -1;
        }
    } else {
        memcpy((char *)&sin.sin_addr.s_addr, (char *)server->h_addr, server->h_length);
    }
    
    if (connect(sock, (struct sockaddr*)&sin, sizeof(sin)) < 0)
    {
        close(sock);
        return -1;
    }

    return sock;
}