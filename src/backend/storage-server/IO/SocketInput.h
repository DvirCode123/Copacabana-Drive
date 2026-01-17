#ifndef SOCKETINPUT_H
#define SOCKETINPUT_H

#include "IInput.h"
#include "commands/Status.h"

#include <iostream>
#include <sys/socket.h>
#include <stdio.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <string.h>
#include <string>

class SocketInput : public IInput {
private:
    // a socket number that will be used for communication
    int socketFd;
    // a private helper function to receive data's length
    int InputLength();
public:
    // a function to receive data through socket
    std::string getInput() override;
    // constructor
    SocketInput(int soc_num);
};

#endif