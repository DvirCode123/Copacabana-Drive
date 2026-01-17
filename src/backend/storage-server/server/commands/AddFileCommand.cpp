#include "AddFileCommand.h"

AddFileCommand::AddFileCommand(std::string path, ICompress* compressor) : ICommand(path), compressor(compressor) {}

std::string AddFileCommand::sliceCommand(const std::string command) {
    // Find the first space which separates the filename and the content
    size_t start = 0;
    size_t end = command.find(' ');

    if (start != command.find_first_not_of(' ')) {
        return Status::BadRequest;
    }

    // Support empty files
    if (end == std::string::npos) {
        this->name = command.substr(start);
        this->content = "";
        return "";
    }

    // Extract the filename part
    this->name = command.substr(start, end - start);

    // Extract the content part
    start = end + 1;
    this->content = command.substr(start);

    // Return the sliced parts
    return "";
}       



std::string AddFileCommand::execute(std::string command) {
    // Slice the command into parts
    std::string result = sliceCommand(command);

    if (result != "") {
        return result;
    }

    if (this->name.empty() || this->name == " ") {
        throw std::invalid_argument("File name cannot be empty");
    }

    // Get the full path
    std::filesystem::path dirPath(path);
    std::filesystem::path filePath = dirPath / this->name;

    // Check if file already exists
    if (std::filesystem::exists(filePath)) {
        return Status::BadRequest;
    }

    // Create output file stream
    std::ofstream outFile(filePath);
            
    // Check if file opened successfully
    if (!outFile) {
        return Status::ServerError;
    }

    // Compress the data using the compressor
    std::string compressedData = compressor->Compress(content);
    
    // Write the compressed data to the file
    outFile << compressedData;

    // Close the file stream
    outFile.close();

    return Status::Created;
}
