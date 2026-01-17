#include "SocketOutput.h"


SocketOutput::SocketOutput(int soc_num): socketFd(soc_num) {}

void SocketOutput::send_length(std::string length) {
     //create a buffer to hold each digit we send
    char digit_buffer[1];
    int digit_len = sizeof(digit_buffer);
    //for every digit in the number representing the length of the data
    for(size_t i = 0; i < length.length(); i++) {
        //insert the digit to the buffer
        digit_buffer[0] = length[i];
        //attempt to send it
        int sent_bytes = send(socketFd, digit_buffer, digit_len, 0);
                if (sent_bytes <= 0) { return; } 
    }
}

void SocketOutput::displayOutput(std::string output) {
    // transfer the data fron a string to a pointer to a char
    const char* data = output.c_str();
    // save the length of the data
    int length = output.size();
    // send each digit in the length seperately according to protocol
    send_length(std::to_string(length) +'\n');

    // a var to save the current location of the data - which also represents the number of bytes sent so far
    int curr_loc = 0;
    // create a buffer to store the data sent
    char buffer[4096];

    //while we haven't sent all the data
    while (curr_loc < length) {
        //determain the data left to send this chucnk - 4096 or a smaller piece that's left
        int data_len = std::min(4096, length - curr_loc);
        //copy the relevant bytes to a buffer
        std::memcpy(buffer, data + curr_loc, data_len);
        //attempt to send the current chunck
        int sent_bytes = send(socketFd, buffer, data_len,0);
        if (sent_bytes <= 0){return;}
        //update the number of bytes sent/current location in the string we want to send
        curr_loc += sent_bytes;
    }
}