#ifndef ICOMPRESS_H
#define ICOMPRESS_H

#include <string>

// Interface for compress functions
class ICompress
{
    public:
        // method to Compress the file
        virtual std::string Compress(std::string txt) = 0;

        // method to Decompress the file
        virtual std::string Decompress(std::string txt) = 0;
};

#endif	