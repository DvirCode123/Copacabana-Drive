#include "GetFileCommand.h"

GetFileCommand::GetFileCommand(std::string path, ICompress* compressor) : ICommand(path), compressor(compressor) {}

std::string GetFileCommand::execute(std::string command) {
    // Extract the filename from the command
    size_t end = command.find(' ');
    if (end != std::string::npos) {
        return Status::NotFound;
    }
    std::string name = command;

    // Validate filename
    if (name.empty()) {
        return Status::NotFound;
    }

    // Create the full file path (directory + filename)
    std::filesystem::path dirPath(this->path);
    std::filesystem::path filePath = dirPath / name;

    // Check if the file exists
    if (!std::filesystem::exists(filePath)) {
        // Handle error: file could not be opened
        return Status::NotFound;
    }

    // Open the file
    std::ifstream file(filePath);

    // Check if the file is opened successfully
    if (!file.is_open()) {
        // Handle error: file could not be opened
        return Status::ServerError;
    }

    // Read the file content into a buffer
    std::stringstream buffer;
    buffer << file.rdbuf();

    // Get the content from the buffer as a string
    std::string content = buffer.str();

    // Close the file
    file.close();

    // Decompress the content before returning
    return Status::OK + compressor->Decompress(content);
}


