#include "ThreadPerClientHandler.h"

void ThreadPerClientHandler::handleClient(IInput* input, IOutput* output, IManager* manager) {
    // Create a new thread for each client
    std::thread thread(&ThreadPerClientHandler::clientHandlerThread, input, output, manager);
    thread.detach();
}

void ThreadPerClientHandler::clientHandlerThread(IInput* input, IOutput* output, IManager* manager) {
    std::string clientInput;

    // Continuously handle client requests
    while (true) {
        clientInput = input->getInput();
        std::string result = manager->run(clientInput);
        output->displayOutput(result);
    }

    // Clean up resources (if needed)
    delete input;
    delete output;
}