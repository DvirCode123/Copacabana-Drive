#include <gtest/gtest.h>
#include "SearchFileCommand.h"
#include "AddFileCommand.h"
#include "FilesTestManagement.h"
#include "BuildCommands.h"
#include "Status.h"

//Integration test to check if SearchFileCommand works correctly after adding files
TEST(SearchFileTests, FileExists) {
    FilesTestManagement::createTestDir();

    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    addCommand->execute("existingFile some content here");
    EXPECT_EQ(searchCommand->execute("content"), Status::OK + "existingFile");
    
    FilesTestManagement::cleanUp();
}

TEST(SearchFileTests, FileDoesNotExist) {
    FilesTestManagement::createTestDir();
    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    EXPECT_EQ(searchCommand->execute("a"), Status::OK);

    FilesTestManagement::cleanUp();
}

TEST(SearchFileTests, MultipleFiles) {
    FilesTestManagement::createTestDir();

    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    addCommand->execute("fileTwo orange grape");
    addCommand->execute("fileThree banana kiwi");

    addCommand->execute("fileOne banana apple");

    std::string result = searchCommand->execute("banana");
    bool foundFileOne = result.find("fileOne") != std::string::npos;
    bool foundFileThree = result.find("fileThree") != std::string::npos;
    bool foundFileTwo = result.find("fileTwo") != std::string::npos;

    EXPECT_TRUE(foundFileOne);
    EXPECT_TRUE(foundFileThree);
    EXPECT_FALSE(foundFileTwo);

    FilesTestManagement::cleanUp();
}

TEST(SearchFileTests, SubStringSearch) {
    FilesTestManagement::createTestDir();

    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    addCommand->execute("fileA hello world");
    addCommand->execute("fileB hell yeah");
    addCommand->execute("fileC worldly matters");

    std::string result = searchCommand->execute("hell");
    bool foundFileA = result.find("fileA") != std::string::npos;
    bool foundFileB = result.find("fileB") != std::string::npos;
    bool foundFileC = result.find("fileC") != std::string::npos;

    EXPECT_TRUE(foundFileA);
    EXPECT_TRUE(foundFileB);
    EXPECT_FALSE(foundFileC);

    FilesTestManagement::cleanUp();
}


//Unit tests for SearchFileCommand
TEST(SearchFileTests, NonExistentContent) {
    FilesTestManagement::createTestDir();

    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    EXPECT_EQ(searchCommand->execute(""), Status::BadRequest);

    FilesTestManagement::cleanUp();
}

TEST(SearchFileTests, EmptyFileList) {
    FilesTestManagement::createTestDir();

    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    EXPECT_EQ(searchCommand->execute("nonexistent"), Status::OK);

    FilesTestManagement::cleanUp();
}

TEST(SearchFileTests, FindInName) {
    FilesTestManagement::createTestDir();

    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    addCommand->execute("myfile important content");
    EXPECT_EQ(searchCommand->execute("myfile"), Status::OK + "myfile");

    FilesTestManagement::cleanUp();
}

TEST(SearchFileTests, FindNameAndContent) {
    FilesTestManagement::createTestDir();

    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    addCommand->execute("datafile critical data inside");
    EXPECT_EQ(searchCommand->execute("data"), Status::OK + "datafile");

    FilesTestManagement::cleanUp();
}

TEST(SearchFileTests, MultipleFileNames) {
    FilesTestManagement::createTestDir();

    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    SearchFileCommand* searchCommand = BuildCommands::buildSearchFileCommand();
    addCommand->execute("fileOne some random content");
    addCommand->execute("fileTwo some other content");

    std::string result = searchCommand->execute("content");
    bool foundFileOne = result.find("fileOne") != std::string::npos;
    bool foundFileTwo = result.find("fileTwo") != std::string::npos;
    bool foundFileThree = result.find("fileThree") != std::string::npos;

    EXPECT_TRUE(foundFileOne);
    EXPECT_TRUE(foundFileTwo);
    EXPECT_FALSE(foundFileThree);

    FilesTestManagement::cleanUp();
}