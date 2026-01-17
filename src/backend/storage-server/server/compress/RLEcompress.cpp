#include "RLEcompress.h"
#include <string>
#include <stdexcept>

//compress a given string.
std::string RLECompress::Compress(std::string big)
{
    std::string compressed = "";

    while (!big.empty()){
        compressed += nextChunk(big);
    }

    return compressed;
}

    
//decompress a given string.
std::string RLECompress::Decompress(std::string small){
    std::string decompressed = "";

    while (!small.empty()) {
        decompressed += opennextchunk(small);
    }

    return decompressed;
}

// Returs the compressed varsion of the first chunk of the same chars and removes it from the orignal string.
std::string RLECompress::nextChunk(std::string& big){
    if (big.empty()) {
        return "";
    }

    char first = big[0];
    int count =1;

    // counts repeated chars.
    size_t len = big.size();
    size_t i = 1;
    while (i < len && big[i] == first){
        count++;
        i++;
    }
    
    // Remove the characters we counted from the given string.
    big.erase(0, count);
    
    // Builds the compressed chunk
    std::string chunk = std::string(1, first) + std::to_string(count) + " ";
    return chunk;
}


std::string RLECompress::opennextchunk(std::string& small){
    if (small.empty()) return "";

    //checks for the needed char and the amount of time he needs to be in the decompressd string
    char c = findchar(small);
    int num = findNum(small);
        
    // Builds the current chunk of the string by puting the given char num(the given number) times
    std::string out(num,c);
        
    // erase the areas we worked on(number + char + space)
    size_t toerase = std::to_string(num).length() + 2;

    small.erase(0, toerase);

    return out;
}

int RLECompress::findNum(std::string full){
    std::string number ="";

    try{
        //singling the number coming after the char, no matter what length
        for (size_t i = 1; i < full.length() && full[i] != ' '; i++) {
            number +=full[i];
        }
        //if there's no number, throw and exception
        if (number.empty()) {throw std::invalid_argument("invalid compression");}

        //convert the number from string to number
        int num = std::stoi(number);
        if (num!=0){
            return num;
        }
        throw std::invalid_argument("invalid compression ");
    }
    catch(...){
        throw std::invalid_argument("invalid compression");
    }
}

char RLECompress::findchar(std::string full){
    //receive the next char
    if(full.empty()) throw std::invalid_argument("invalid compression");
    return full[0];
}