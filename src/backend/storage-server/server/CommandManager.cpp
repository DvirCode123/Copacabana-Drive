#include "CommandManager.h"
#include "commands/Status.h"

using namespace std;

//seperating between the command (add/get/search) itself and the rest of the line
string CommandManager::getCommand(string& s){
    string command = "";
    int i = 0;
    //add every char of the command itself (the word until the first space to another string)
    for(i = 0; i < s.length() && s[i] != ' '; i++){
        command += s[i];
    }
    //erase from the original string the first word (the command)
    s.erase(0, i);
    //if there was space before the rest of the line, erase it as well
    if (!s.empty() && s[0] == ' ')
    s.erase(0, 1);
    return command;
}

void CommandManager::lower(string &str) {
    for (char &c : str) {
        c = std::tolower(c);
    }
}

string CommandManager::run(string task) {
        string command = getCommand(task);
        lower(command);
        //if the command does not exist, keep going as usual
        if (commands.find(command) == commands.end()) {
            return Status::BadRequest;
        }

        //try to execute the command
        try {
            std::lock_guard<std::mutex> lock(mtx);
            return commands[command]->execute(task);
        }
        catch(...){
            return Status::ServerError;
        }
    }
