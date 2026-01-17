#ifndef BUILD_COMMANDS_H
#define BUILD_COMMANDS_H

#include "AddFileCommand.h"
#include "GetFileCommand.h"
#include "SearchFileCommand.h"
#include "DeleteFileCommand.h"

class BuildCommands {
    public:
        static AddFileCommand* buildAddFileCommand();
        static GetFileCommand* buildGetFileCommand();
        static SearchFileCommand* buildSearchFileCommand();
        static DeleteFileCommand* buildDeleteFileCommand();
};

#endif