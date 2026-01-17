#ifndef COMMANDMANAGER_H
#define COMMANDMANAGER_H

#include "GetFileCommand.h"
#include "AddFileCommand.h"
#include "SearchFileCommand.h"
#include "ICommand.h"
#include "Status.h"

#include "Status.h"
#include "IManager.h"

#include "IOutput.h"
#include "IInput.h"

#include <map>
#include <string>
#include <mutex>

using namespace std;
class CommandManager : public IManager {
    private:
        //map that covers all the commands
        map<string, ICommand*> commands;
        //path variable
        string path;
        //mutex for thread safety
        mutex mtx;
        //a function to seperate the command word and the rest of the command
        string getCommand(string& s);
        void lower(string &str);

    public:
        //constructor
        CommandManager(string path, map<string, ICommand*> commands) : path(path), commands(commands) {};
        //running the app
        string run(string task) override;
};

#endif