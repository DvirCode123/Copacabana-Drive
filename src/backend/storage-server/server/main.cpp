#include <map>
#include <string>
#include <cstdlib>

#include "AddFileCommand.h"
#include "GetFileCommand.h"
#include "SearchFileCommand.h"
#include "DeleteFileCommand.h"

#include "ICompress.h"
#include "RLEcompress.h"
#include <iostream>
#include "CommandManager.h"
#include "ServerApp.h"
#include "SocketFactory.h"
#include "ThreadPoolClientHandler.h"

using namespace std;

int getEnvInt(const char* key, int defaultValue) {
    const char* val = std::getenv(key);
    if (val == nullptr) {
        return defaultValue;
    }
    return std::atoi(val);
}

int main(int argc, char* argv[]) {

    ICompress* compressor = new RLECompress();
    map<string, ICommand*> commands;

    //get the port from the arguments
    int port = std::atoi(argv[1]);

    //get the enviorment variable (which storge on the docker)
    const char* env = std::getenv("APP_DIR");
    std::string path = "";

    if (env != nullptr) {
        path = env;
    }

    //get the thread pool size from the enviorment variable
    env = std::getenv("THREAD_POOL_SIZE");
    int threadPoolSize;

    if (env != nullptr) {
        threadPoolSize = std::atoi(env);
    }

    //add to commands map the relevant commmands
    commands["post"] = new AddFileCommand(path, compressor);
    commands["get"] = new GetFileCommand(path, compressor);
    commands["search"] = new SearchFileCommand(path, compressor);
    commands["delete"] = new DeleteFileCommand(path);

    IManager* manager = new CommandManager(path, commands);
    SocketFactory* socketFactory = new SocketFactory();
    IClientHandler* clientHandler = new ThreadPoolClientHandler(threadPoolSize);

    ServerApp server(port, 10, socketFactory, clientHandler, manager);
    server.run();

    return 0;
}