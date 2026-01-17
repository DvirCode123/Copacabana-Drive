#include <gtest/gtest.h>
#include "AddFileCommand.h"
#include <filesystem>
#include "RLEcompress.h"
#include <cstdlib>
#include "BuildCommands.h"
#include "FilesTestManagement.h"
#include "Status.h"


TEST(AddFileCompression, emptyFile) {
    FilesTestManagement::createTestDir();
    AddFileCommand* command = BuildCommands::buildAddFileCommand();
    EXPECT_EQ(command->execute("empty_file1"),  Status::Created);
    EXPECT_EQ(command->execute("empty_file2 "), Status::Created);
    EXPECT_EQ(command->execute("empty_file3      "), Status::Created);     
    FilesTestManagement::cleanUp();
}

TEST(AddFileCompression, AcceptableSpaces) {
    FilesTestManagement::createTestDir();
    AddFileCommand* command = BuildCommands::buildAddFileCommand();
    EXPECT_EQ(command->execute("some_file bla bla bla content"), Status::Created); 
    EXPECT_EQ(command->execute("some_file1     bla bla bla content"), Status::Created);
    EXPECT_EQ(command->execute("     some_filebla bla bla content   "), Status::BadRequest);  
    FilesTestManagement::cleanUp();
}


TEST(AddFileCompression, SameFileName) {
    FilesTestManagement::createTestDir();
    AddFileCommand* command = BuildCommands::buildAddFileCommand();
    EXPECT_EQ(command->execute("test popopopopop"), Status::Created); 
    EXPECT_EQ(command->execute("test nopopnoponpop"), Status::BadRequest);
    EXPECT_EQ(command->execute("test      yespopyespop"), Status::BadRequest);
    EXPECT_EQ(command->execute("tes t      yespopyespop"), Status::Created);
    EXPECT_EQ(command->execute("t1est      yespopyespop"), Status::Created);
    FilesTestManagement::cleanUp();
}


TEST(AddFileCompression, AprovedFiles) {
    FilesTestManagement::createTestDir();
    AddFileCommand* command = BuildCommands::buildAddFileCommand();
    EXPECT_EQ(command->execute("file1 this is file 1"),  Status::Created); 
    EXPECT_EQ(command->execute("file1234 p"),  Status::Created);
    EXPECT_EQ(command->execute("123 456"),  Status::Created); 
    FilesTestManagement::cleanUp(); 
}