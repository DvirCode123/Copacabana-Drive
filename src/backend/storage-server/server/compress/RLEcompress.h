#ifndef RLECOMPRESS_H
#define RLECOMPRESS_H

#include "ICompress.h"

// Class for RLE compress
class RLECompress : public ICompress 
{
    public:
        // method to Compress the file
        std::string Compress(std::string big) override;

        // method to Decompress the file
        std::string Decompress(std::string small) override;

    private:
        std::string nextChunk(std::string& big);
        std::string opennextchunk(std::string& small);
        int findNum(std::string full);
        char findchar(std::string full);
};
#endif

