#ifndef DELETEFILECOMMAND_H
#define DELETEFILECOMMAND_H

#include "ICommand.h"
#include "Status.h"

#include <filesystem>
#include <string>
#include <stdexcept>

// Command to delete a file
class DeleteFileCommand : public ICommand
{
    private:
        std::string name;

    public:
        // Constructor
        DeleteFileCommand(std::string path);

        // Override the execute method to delete the file
        std::string execute(std::string command) override;
};

#endif