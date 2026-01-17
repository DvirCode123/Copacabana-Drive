#ifndef IINPUT_H
#define IINPUT_H
#include <string>

//Interface for input 
class IInput {
public:
    //Pure virtual method to receive input from user
    virtual std::string getInput() = 0;

    virtual ~IInput() = default;
};

#endif