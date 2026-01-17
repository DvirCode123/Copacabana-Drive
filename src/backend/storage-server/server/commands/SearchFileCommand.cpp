#include "SearchFileCommand.h"

SearchFileCommand::SearchFileCommand(std::string path, ICompress* compressor): ICommand(path), compressor(compressor) {}

std::string SearchFileCommand::execute(std::string command)
{
    //can't search for empty string by assignment defenition
    if (command == ""){
        return Status::BadRequest;
    } 

    std::string containing;
    std::filesystem::path p = path;

    //if the path that was given to the function does not exist, throw an exception
    if (!std::filesystem::exists(path) || !std::filesystem::is_directory(path)) {
        throw std::invalid_argument("Directory not found");
    }

    GetFileCommand fileReader(path, compressor);

    //pass every file in the directory
    for (const auto& entry : std::filesystem::directory_iterator(path)) {
        if (!entry.is_regular_file()){
            continue;
        }
        std::string fullpath = entry.path().string(); // gives the path to the file
        std::string filename = entry.path().filename().string();

        try {
            //Get the file content
            std::string content = fileReader.execute(filename);

            // If it contains the search text add to the list
            if (filename.find(command) != std::string::npos || content.find(command) != std::string::npos) {
                containing += filename + " ";   
            }
        } catch (...) {
            continue;
        }
    }
    
    if (!containing.empty() && containing.back() == ' ') {
        containing.pop_back();  
    }

    return Status::OK + containing;
}
