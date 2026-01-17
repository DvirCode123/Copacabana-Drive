cmake_minimum_required(VERSION 3.10)

project(Tests)

set(CMAKE_CXX_STANDARD 17)

include (FetchContent)
FetchContent_Declare(
    googletest
    URL https://github.com/google/googletest/archive/refs/tags/release-1.11.0.zip
)

set(gtest_force_shared_crt ON CACHE BOOL "" FORCE)
FetchContent_MakeAvailable(googletest)

# Add include directories for the source files
include_directories(${PROJECT_SOURCE_DIR}/../src/storage-server)

# Add all test source files here
file (GLOB TEST_SOURCES "*.cpp")

# Add source files from the main project if neede
include_directories(${PROJECT_SOURCE_DIR}/../src/storage-server)
include_directories(${PROJECT_SOURCE_DIR}/../src/storage-server/IO)
include_directories(${PROJECT_SOURCE_DIR}/../src/storage-server/server)
include_directories(${PROJECT_SOURCE_DIR}/../src/storage-server/server/commands)
include_directories(${PROJECT_SOURCE_DIR}/../src/storage-server/server/compress)
include_directories(${PROJECT_SOURCE_DIR}/../src/storage-server/client)

file(GLOB PROJECT_SOURCES 
    "${PROJECT_SOURCE_DIR}/../src/storage-server/IO/*.cpp"
    "${PROJECT_SOURCE_DIR}/../src/storage-server/server/commands/*.cpp"
    "${PROJECT_SOURCE_DIR}/../src/storage-server/server/compress/*.cpp"
    "${PROJECT_SOURCE_DIR}/../src/storage-server/server/server/*.cpp"
    "${PROJECT_SOURCE_DIR}/../src/storage-server/server/IO/*.cpp"
    "${PROJECT_SOURCE_DIR}/../src/storage-server/server/*.cpp"
    "${PROJECT_SOURCE_DIR}/../src/storage-server/client/*.cpp"
)

# Exclude main.cpp from PROJECT_SOURCES
list(FILTER PROJECT_SOURCES EXCLUDE REGEX ".*main\\.cpp$")

add_executable(runTests ${TEST_SOURCES} ${PROJECT_SOURCES})

target_link_libraries(runTests gtest_main)