#ifndef SEARCHFILECOMMAND_H
#define SEARCHFILECOMMAND_H

#include <string>
#include <filesystem>
#include <list>
#include <iostream>

#include "ICommand.h"
#include "GetFileCommand.h"
#include "ICompress.h"
#include "Status.h"

// Command to search a file by content
class SearchFileCommand : public ICommand  
{

    private:
        ICompress* compressor;

    public:
            // Constructor
            SearchFileCommand(std::string path, ICompress* compressor);        

            // Override the execute method to search a file by content
            std::string execute(std::string command) override;
};

#endif //SEARCHFILECOMMAND_H