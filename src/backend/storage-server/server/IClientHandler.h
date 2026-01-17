#ifndef IClientHandler_H
#define IClientHandler_H

#include "IInput.h"
#include "IOutput.h"
#include "IManager.h"

class IClientHandler {
public:
    virtual void handleClient(IInput* input, IOutput* output, IManager* manager) = 0;
    virtual ~IClientHandler() = default;
};

#endif