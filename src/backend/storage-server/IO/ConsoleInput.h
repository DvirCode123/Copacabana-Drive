#ifndef CONSOLEINPUT_H
#define CONSOLEINPUT_H

//include string and the interface's header file
#include "IInput.h"
#include <string>

//class for input via Console/terminal
class ConsoleInput : public IInput {
public:

    //implement method to receive input from user via terminal
    std::string getInput() override;
};

#endif