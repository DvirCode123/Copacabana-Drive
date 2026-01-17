#include "SocketInput.h"

SocketInput::SocketInput(int soc_num) : socketFd(soc_num) {}

int SocketInput::InputLength() {
    //create a buffer to hold each digit we receive
    char buffer[1];
    // a variable to store the length of the upcoming number
    std::string length = "";
    int expected_data_len = sizeof(buffer);
    //read a difit (or \n if the message is 0 bytes-long)
    int read_bytes = recv(socketFd, buffer, expected_data_len,0); if(read_bytes <= 0){return -1;}
    //while we haven't finished reading the entire length
    while (buffer[0]!='\n'){
        //add the current digit to the whole number
        length += buffer[0];
        //attempt to read another digit
        int read_bytes = recv(socketFd, buffer, expected_data_len,0);
        if(read_bytes <= 0){return -1;}
    }
    //return the length of the message about to come
    if (length.empty()) {
        return -1; 
    }

    // Safety check 
    try {
        return std::stoi(length);
    } catch (const std::exception& e) {
        // return error instead of crashing
        return -1; 
    }
}


std::string SocketInput::getInput() {
    //get the length of the upcoming message
    int length = InputLength();
    //the the number came off wrong, problen receiving it, alert it as a server error (as ex requierments)
    if(length == -1) {return "";}
    //store the bytes already read in a variable
    int bytesReadOverall = 0;
    // a avriable to store the data we want to receive
    std::string data = "";
    //a buffer to store each chunck
    char buffer[4096];
    int bufferSize = (int)sizeof(buffer); 
    //while the is more data to read
    while (bytesReadOverall<length){
        //determain the data left to receive this chucnk - 4096 or a smaller piece that's left
        int expected_data_len = std::min(bufferSize, length - bytesReadOverall);
        //attempt to receive data
        int read_bytes = recv(socketFd, buffer, expected_data_len,0);
        if(read_bytes <=0) {return Status::ServerError;}
        //add the data to the relevant var
        data += std::string(buffer, read_bytes);
        //update the length of the data read so far
        bytesReadOverall += read_bytes;
    }
    return data;
}