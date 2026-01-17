#include <iostream>
#include <cstdlib>

#include "ClientApp.h"
#include "ConsoleInput.h"
#include "ConsoleOutput.h"

int main(int argc, char* argv[]) {
    //set the ip and port to what we got from the user (docker)
    const char* ip = argv[1];
    int port = std::atoi(argv[2]);

    //create objects to display and get information from terminal
    ConsoleInput userInput = ConsoleInput();
    ConsoleOutput userOutput = ConsoleOutput();

    //create a client and run it
    ClientApp app(userInput, userOutput, port, ip);
    
    app.run();
    return 0;
}