#ifndef STATUS_H
#define STATUS_H

#include <string>
using namespace std;

class Status {
public:
    static const string OK;
    static const string NoContent;
    static const string NotFound;
    static const string BadRequest;
    static const string Created;
    static const string ServerError;

private:
    Status();
};

#endif
