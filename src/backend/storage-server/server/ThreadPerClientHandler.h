#ifndef THREADPERCLIENTHANDLER_H
#define THREADPERCLIENTHANDLER_H

#include "IClientHandler.h"

#include <thread>
#include <unistd.h>

#include "IInput.h"
#include "IOutput.h"
#include "IManager.h"

class ThreadPerClientHandler : public IClientHandler {
private:
    // Thread function to handle client
    static void clientHandlerThread(IInput* input, IOutput* output, IManager* manager);
public:
    // Override the handleClient method to create a new thread for each client  
    void handleClient(IInput* input, IOutput* output, IManager* manager) override;
};

#endif 