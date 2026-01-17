#ifndef ADDFILECOMMAND_H
#define ADDFILECOMMAND_H

#include <string>
#include <vector>
#include <fstream>
#include <filesystem>
#include <stdexcept>

#include "Status.h"
#include "ICommand.h"
#include "ICompress.h"

// Command to add a file
class AddFileCommand : public ICommand  
{
    private:
        // a compressor
        ICompress* compressor;
        std::string name;
        std::string content;

        // method to slice the command (file name + content) into parts
        std::string sliceCommand(const std::string command);

    public:
        // Constructor
        AddFileCommand(std::string path, ICompress* compressor);

        // Override the execute method to add the file
        std::string execute(std::string command) override;
};

#endif // ADDFILECOMMAND_H