#include "BuildCommands.h"
#include "FilesTestManagement.h"

AddFileCommand* BuildCommands::buildAddFileCommand() {
    std::string path = FilesTestManagement::getTestFilesPath();
    ICompress* compressor = FilesTestManagement::getCompressor();
    return new AddFileCommand(path, compressor);
}

GetFileCommand* BuildCommands::buildGetFileCommand() {
    std::string path = FilesTestManagement::getTestFilesPath();
    ICompress* compressor = FilesTestManagement::getCompressor();
    return new GetFileCommand(path, compressor);
}

SearchFileCommand* BuildCommands::buildSearchFileCommand() {
    std::string path = FilesTestManagement::getTestFilesPath();
    ICompress* compressor = FilesTestManagement::getCompressor();
    return new SearchFileCommand(path, compressor);
}

DeleteFileCommand* BuildCommands::buildDeleteFileCommand() {
    std::string path = FilesTestManagement::getTestFilesPath();
    return new DeleteFileCommand(path);
}