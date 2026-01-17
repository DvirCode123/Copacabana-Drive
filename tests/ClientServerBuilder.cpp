#include <map>
#include <string>
#include <cstdlib>
#include <iostream>

#include "AddFileCommand.h"
#include "GetFileCommand.h"
#include "SearchFileCommand.h"
#include "ConsoleInput.h"
#include "ConsoleOutput.h"
#include "ICompress.h"
#include "RLEcompress.h"
#include "CommandManager.h"
#include "ServerApp.h"
#include "SocketFactory.h"
#include "ThreadPerClientHandler.h"
#include "ClientApp.h"
#include "ClientServerBuilder.h"

ClientApp getClient() {
    const char* ip = "127.0.0.1";
    int port = 12345;

    ConsoleInput userInput = ConsoleInput();
    ConsoleOutput userOutput = ConsoleOutput();

    return ClientApp(userInput, userOutput, port, ip);
    
}

void ClientServerBuilder::startServer(int port) {
    std::thread serverThread([port]() {
        try {
            std::string path = "./test_storage_" + std::to_string(port);
            std::string cmd = "mkdir -p " + path;
            system(cmd.c_str());

            ICompress* compressor = new RLECompress();
            std::map<std::string, ICommand*> commands;

            commands["post"] = new AddFileCommand(path, compressor);
            commands["get"] = new GetFileCommand(path, compressor);
            commands["search"] = new SearchFileCommand(path, compressor);

            IManager* manager = new CommandManager(path, commands);
            SocketFactory* socketFactory = new SocketFactory();
            IClientHandler* clientHandler = new ThreadPerClientHandler();

            ServerApp server(port, 10, socketFactory, clientHandler, manager);
            server.run(); 
        } catch (const std::exception& e) {
            return;
        }
    });

    serverThread.detach();
    sleep(3);
}