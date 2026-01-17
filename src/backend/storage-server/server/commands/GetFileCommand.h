#ifndef GETFILECOMMAND_H
#define GETFILECOMMAND_H

#include "ICommand.h"
#include "Status.h"
#include "ICompress.h"

#include <fstream>
#include <filesystem>
#include <string>
#include <stdexcept>
#include <sstream>

// Command to get a file
class GetFileCommand : public ICommand  
{
    private:
        //compressor
        ICompress* compressor;
        std::string name;

    public:
        // Constructor
        GetFileCommand(std::string path, ICompress* compressor);

        // Override the execute method to get the file
        std::string execute(std::string command) override;
};

#endif // GETFILECOMMAND_H