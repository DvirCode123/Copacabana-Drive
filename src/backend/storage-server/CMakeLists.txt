cmake_minimum_required(VERSION 3.10)

project(DrIvE-024)

set(CMAKE_CXX_STANDARD 17)

# Add include directories for the source files
include_directories(.)
include_directories(server)
include_directories(client)
include_directories(IO)
include_directories(server/commands)
include_directories(server/compress)

# Add all test source files here
file(GLOB SHARED_SOURCES 
    "server/commands/*.cpp"
    "server/compress/*.cpp"
    "IO/*.cpp"
)

file(GLOB SERVER_SOURCES "server/*.cpp")
file(GLOB CLIENT_SOURCES "client/*.cpp")

# Create the executable file from the source files
add_executable(server_app ${SERVER_SOURCES} ${SHARED_SOURCES})
add_executable(client_app ${CLIENT_SOURCES} ${SHARED_SOURCES})

target_link_libraries(server_app pthread)
target_link_libraries(client_app pthread)