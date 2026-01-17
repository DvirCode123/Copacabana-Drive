#ifndef THREADPOOLCLIENTHANDLER_H
#define THREADPOOLCLIENTHANDLER_H

#include "IClientHandler.h"

#include <thread>
#include <unistd.h>

#include "IInput.h"
#include "IOutput.h"
#include "IManager.h"
#include "ThreadPool.h"

class ThreadPoolClientHandler : public IClientHandler {
private:
    ThreadPool threadPool;

    // Thread function to handle client
    static void clientHandlerThread(IInput* input, IOutput* output, IManager* manager);
public:
    // Constructor to initialize thread pool with a specified number of threads
    ThreadPoolClientHandler(size_t numThreads) : threadPool(numThreads) {}

    // Override the handleClient method to create a new thread for each client  
    void handleClient(IInput* input, IOutput* output, IManager* manager) override;
};

#endif 