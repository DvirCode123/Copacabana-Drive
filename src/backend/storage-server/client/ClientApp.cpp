#include "ClientApp.h"
#include <SocketFactory.h>

ClientApp::ClientApp(IInput& ui, IOutput& uo, int n,const char* ia)
    : userinput(ui), useroutput(uo), port_no(n), ip_address(ia) {
        //create a socket factory from which we will bring a new sock number and send/recv operations
        SocketFactory* s = new SocketFactory();
        sock_id = s->createClientSocket(ip_address, port_no);
        input = s->createInputSocket(sock_id);
        output =  s->createOutputSocket(sock_id);
    }

void ClientApp::run() {

    while (true)
    {
        //receive a command from user
        std::string msg = userinput.getInput();
        //send it through the socket to the server
        output->displayOutput(msg);
        //receive the server's answer
        std::string response = input->getInput();
        //show the user the server's response
        useroutput.displayOutput(response);
    }
    close(sock_id);
}