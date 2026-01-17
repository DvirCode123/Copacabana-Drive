#include "DeleteFileCommand.h"

DeleteFileCommand::DeleteFileCommand(std::string path) : ICommand(path) {}

std::string DeleteFileCommand::execute(std::string command) {
    // Extract the filename from the command
    size_t end = command.find(' ');
    if (end != std::string::npos) {
        return Status::BadRequest;
    }
    this->name = command;

    // Validate filename
    if (this->name.empty() || this->name == " ") {
        return Status::BadRequest;
    }

    // Create the full file path (directory + filename)
    std::filesystem::path dirPath(this->path);
    std::filesystem::path filePath = dirPath / this->name;

    // Check if the file exists
    if (!std::filesystem::exists(filePath)) {
        return Status::NotFound;
    }

    // Attempt to delete the file
    try {
        std::filesystem::remove(filePath);
    } catch (const std::filesystem::filesystem_error& e) {
        return Status::ServerError;
    }

    return Status::NoContent;
}