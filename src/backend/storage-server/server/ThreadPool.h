#ifndef THREADPOOL_H
#define THREADPOOL_H

#include <vector>
#include <queue>

#include <iostream>
#include <thread>
#include <mutex>
#include <atomic>
#include <condition_variable>
#include <string>
#include <cstring>
#include <functional>
#include <unistd.h>


class ThreadPool{
    private:
        // Task queue
        std::queue<std::function<void()>> tasks;
        // Worker threads
        std::vector<std::thread> workers;

        // Synchronization
        std::mutex queue_mutex;
        std::condition_variable condition;
        std::atomic<bool> stop;

        void workerFunction();
    
    public:
        ThreadPool(size_t threads);
        ~ThreadPool();

        void addTask(std::function<void()> task);
};

#endif