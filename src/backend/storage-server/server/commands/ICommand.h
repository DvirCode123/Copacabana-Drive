#ifndef ICOMMAND_H
#define ICOMMAND_H
#include <string>

// Interface for command pattern
class ICommand
{
    protected:
        const std::string path;

    public:
        ICommand(std::string path);

        // Pure virtual method to execute the command
        virtual std::string execute(std::string command) = 0;
};

#endif
