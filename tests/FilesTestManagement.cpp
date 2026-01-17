#include "FilesTestManagement.h"

std::string FilesTestManagement::getTestFilesPath() {
    // Get the test directory from environment variable
    const char* env = std::getenv("TEST_DIR");
    std::string testDir = "";

    // If the environment variable is set, use it
    if (env != nullptr) {
        testDir = env;
    }

    return testDir;
}

void FilesTestManagement::cleanUp() {
    // Get the test directory from environment variable
    std::string testDir = FilesTestManagement::getTestFilesPath();

    // Remove the test directory and its contents
    if (std::filesystem::exists(testDir)) {
            std::filesystem::remove_all(testDir);
    }
}

void FilesTestManagement::createTestDir() {
    FilesTestManagement::cleanUp();
    std::string testDir = FilesTestManagement::getTestFilesPath();
    std::filesystem::create_directory(testDir);
}

ICompress* FilesTestManagement::getCompressor() {
    ICompress* compressor = new RLECompress();
    return compressor;
}