#ifndef IMANAGER_H
#define IMANAGER_H

#include <string>
#include <map>
#include "commands/ICommand.h"

class IManager {
public:
    ~IManager() = default;
    virtual std::string run(std::string task) = 0;
    IManager() = default;
};

#endif