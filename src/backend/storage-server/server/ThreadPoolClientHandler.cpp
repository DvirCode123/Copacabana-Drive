#include "ThreadPoolClientHandler.h"

void ThreadPoolClientHandler::handleClient(IInput* input, IOutput* output, IManager* manager) {
    threadPool.addTask([input, output, manager]() {
        clientHandlerThread(input, output, manager);
    });
}

void ThreadPoolClientHandler::clientHandlerThread(IInput* input, IOutput* output, IManager* manager) {
    std::string clientInput;

    // Continuously handle client requests
    while (true) {
        clientInput = input->getInput();
        if (clientInput.empty() || clientInput == "\0" || clientInput == "exit") {
            break;
        }
        std::string result = manager->run(clientInput);
        output->displayOutput(result);
    }

    // Clean up resources (if needed)
    delete input;
    delete output;
}