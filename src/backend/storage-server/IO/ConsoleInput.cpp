#include "ConsoleInput.h"
#include <iostream>
//get a line of input from the user
std::string ConsoleInput::getInput() {
    //a string to store the command received from terminal
    std::string command;
    //receive the string the user entered until (/r/n) /n
    std::getline(std::cin, command);
    //if we're on windows os, and there's /r at the end of the string. remove it
     if (!command.empty() && command.back() == '\r') {
        command.pop_back();
    }
    return command;
}