#ifndef CLIENTAPP_H
#define CLIENTAPP_H

#include <iostream>
#include <sys/socket.h>
#include <stdio.h>
#include <netinet/in.h>
#include <arpa/inet.h>
#include <unistd.h>
#include <string.h>
#include <netdb.h>

#include "IInput.h"
#include "IOutput.h"
#include "SocketInput.h"
#include "SocketOutput.h"

class ClientApp {
private:
    //object for send/recv functionalities and 2 objects to show data and recv data from terminal
    IInput* input;
    IOutput* output;
    IInput& userinput;
    IOutput& useroutput;

    //define socket-related variables - socket number, server port and ip
    const char* ip_address = "127.0.0.1";
    const int port_no;
    int sock_id;


public:
    // a constructor
    ClientApp(IInput& ui, IOutput& uo, int n,const char* ia);
    // a function to eun the client and never stops
    void run();
};
#endif