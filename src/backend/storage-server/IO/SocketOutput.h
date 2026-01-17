#ifndef SOCKETOUTPUT_H
#define SOCKETOUTPUT_H

#include "IOutput.h"
#include "commands/Status.h"

#include <iostream>
#include <sys/socket.h>
#include <stdio.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <string.h>
#include <string>
#include <algorithm>
#include <cstring>

class SocketOutput : public IOutput {
private:
    // a socket number through which we will send data
    int socketFd;
    // a private helper function to send the data length seperately
    void send_length(std::string length);
public:
    // constructor
    SocketOutput(int soc_num);
    // a function to send the data through socket
    void displayOutput(std::string output) override;
};

#endif