#ifndef IOutput_H
#define IOutput_H
#include <string>

//Interface for output
class IOutput {
public:
    //Pure virtual method to show output to the user
    virtual void displayOutput(std::string output) = 0;

    virtual ~IOutput() = default;
};    


#endif