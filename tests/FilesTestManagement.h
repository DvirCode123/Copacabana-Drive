#ifndef FILES_TEST_MANAGEMENT_H
#define FILES_TEST_MANAGEMENT_H

#include <filesystem>
#include <cstdlib>
#include <string>
#include "ICompress.h"
#include "RLEcompress.h"

class FilesTestManagement {
    public:
        static void cleanUp();
        static void createTestDir();
        static std::string getTestFilesPath();
        static ICompress* getCompressor();
};

#endif