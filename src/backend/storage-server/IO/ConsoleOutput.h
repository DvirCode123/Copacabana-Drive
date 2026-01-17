#ifndef CONSOLEOUTPUT_H
#define CONSOLEOUTPUT_H

//include string and the interface's header file
#include "IOutput.h"
#include <string>

//class for output via Console/terminal
class ConsoleOutput : public IOutput {
public:

    //implement method to show output to user via terminal
    void displayOutput(std::string output) override;
};

#endif