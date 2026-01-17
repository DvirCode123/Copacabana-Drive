#include <gtest/gtest.h>
#include "GetFileCommand.h"
#include <filesystem>
#include "RLEcompress.h"
#include <cstdlib>
#include "AddFileCommand.h"
#include "DeleteFileCommand.h"
#include "BuildCommands.h"
#include "FilesTestManagement.h"
#include "Status.h"

TEST(DeleteTest, deleteAddedFile){
    FilesTestManagement::createTestDir();
    
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    GetFileCommand* getCommand = BuildCommands::buildGetFileCommand();
    DeleteFileCommand* deleteCommand = BuildCommands::buildDeleteFileCommand();
    
    addCommand->execute("tryingdel deletemeplz");
    
    EXPECT_EQ(deleteCommand->execute("tryingdel"), Status::NoContent);
    EXPECT_EQ(getCommand->execute("tryingdel"), Status::NotFound);
    
    FilesTestManagement::cleanUp();
}

TEST(DeleteTest, DeleteOnlyAskedFile){
    FilesTestManagement::createTestDir();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    GetFileCommand* getCommand = BuildCommands::buildGetFileCommand();
    DeleteFileCommand* deleteCommand = BuildCommands::buildDeleteFileCommand();
    
    addCommand->execute("tryingdel deletemeplz");
    addCommand->execute("dontdelete girlllll");
    
    deleteCommand->execute("tryingdel");
    
    EXPECT_EQ(getCommand->execute("tryingdel"), Status::NotFound);
    
    std::string expectedContent = Status::OK + "girlllll"; 
    EXPECT_EQ(getCommand->execute("dontdelete"), expectedContent);
    
    FilesTestManagement::cleanUp();
}

TEST(DeleteTest, DeleteNonExixtentFile){
    FilesTestManagement::createTestDir();
    DeleteFileCommand* deleteCommand = BuildCommands::buildDeleteFileCommand();
    
    EXPECT_EQ(deleteCommand->execute("byebye"), Status::NotFound);    
    
    FilesTestManagement::cleanUp();
}

TEST(DeleteTest, DeleteWithMissingArgs){
    FilesTestManagement::createTestDir();
    DeleteFileCommand* deleteCommand = BuildCommands::buildDeleteFileCommand();
    
    EXPECT_EQ(deleteCommand->execute(""), Status::BadRequest);
    EXPECT_EQ(deleteCommand->execute("   "), Status::BadRequest);

    FilesTestManagement::cleanUp();
}