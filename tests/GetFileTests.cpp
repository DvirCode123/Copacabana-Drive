#include <gtest/gtest.h>
#include "GetFileCommand.h"
#include <filesystem>
#include "RLEcompress.h"
#include <cstdlib>
#include "AddFileCommand.h"
#include "BuildCommands.h"
#include "FilesTestManagement.h"

TEST(GetFileTests, AcceptableSpaces) {
    FilesTestManagement::createTestDir();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    GetFileCommand* getCommand = BuildCommands::buildGetFileCommand();
    addCommand->execute("spaces_file      ");
    addCommand->execute("endFileSpaces   pop    ");
    EXPECT_EQ(getCommand->execute("spaces_file"), Status::OK + "     ");   
    EXPECT_EQ(getCommand->execute("endFileSpaces"), Status::OK + "  pop    ");  
    FilesTestManagement::cleanUp();
}



TEST(GetFileTests, specialChars) {
    FilesTestManagement::createTestDir();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    GetFileCommand* getCommand = BuildCommands::buildGetFileCommand();
    addCommand->execute("slashAndDollar c//sdw$$$");
    addCommand->execute("dotDot c::9yyy");
    addCommand->execute("largeSmall <test9yyy>jo ");
    addCommand->execute("questionMark what??the");
    addCommand->execute("backSlash //pop//");
    addCommand->execute("standingLine line||standsTall|");
    EXPECT_EQ(getCommand->execute("slashAndDollar"), Status::OK + "c//sdw$$$"); 
    EXPECT_EQ(getCommand->execute("dotDot"), Status::OK + "c::9yyy");
    EXPECT_EQ(getCommand->execute("largeSmall"), Status::OK + "<test9yyy>jo ");  
    EXPECT_EQ(getCommand->execute("questionMark"), Status::OK + "what??the");  
    EXPECT_EQ(getCommand->execute("backSlash"), Status::OK + "//pop//");  
    EXPECT_EQ(getCommand->execute("standingLine"), Status::OK + "line||standsTall|");
    addCommand->execute("stars *countingStars");
    EXPECT_EQ(getCommand->execute("stars"), Status::OK + "*countingStars");
    FilesTestManagement::cleanUp();
}


TEST(GetFileTests, regularCases) {
    FilesTestManagement::createTestDir();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    GetFileCommand* getCommand = BuildCommands::buildGetFileCommand();
    addCommand->execute("testAnswers a=1b=c");
    addCommand->execute("theCourseGrades 0,0,0,0,0,0....");
    addCommand->execute("thisProjectGrade 100000000000000");
    EXPECT_EQ(getCommand->execute("testAnswers"), Status::OK + "a=1b=c"); 
    EXPECT_EQ(getCommand->execute("theCourseGrades"), Status::OK + "0,0,0,0,0,0....");
    EXPECT_EQ(getCommand->execute("thisProjectGrade"), Status::OK + "100000000000000");  
    FilesTestManagement::cleanUp();
}

TEST(GetFileTests, LongLines) {
    FilesTestManagement::createTestDir();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    GetFileCommand* getCommand = BuildCommands::buildGetFileCommand();
    std::string veryLongLine = "This is a very long line intended to test the ability of the file-reading function to process extremely long sequences of characters without truncation or unexpected termination, ensuring that the implementation correctly handles continuous data that spans far beyond typical line lengths found in normal text files, including punctuation, numbers such as 1234567890, repeated patterns like ABCDEFGHIJKLMNOPQRSTUVWXYZ, and various symbols !@#$%^&*()_+-=[]{}|;':\",.<>/? to fully stress the robustness of the underlying logic in a realistic yet exaggerated scenario that pushes the boundaries of typical file-processing operations and guarantees the integrity of the entire input from start to finish.";
    addCommand->execute("veryLongLine " + veryLongLine);
    EXPECT_EQ(getCommand->execute("veryLongLine"), Status::OK + veryLongLine); 
    FilesTestManagement::cleanUp();
}


TEST(GetFileTests, backSlashZero) {
    FilesTestManagement::createTestDir();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    GetFileCommand* getCommand = BuildCommands::buildGetFileCommand();
    addCommand->execute("slashZero I Know You I Walked With You Once Upon A Dream\\0");
    addCommand->execute("manInTheMiddle I Know You I Walked \\0With You Once Upon A Dream");
    EXPECT_EQ(getCommand->execute("manInTheMiddle"), Status::OK + "I Know You I Walked \\0With You Once Upon A Dream");   
    EXPECT_EQ(getCommand->execute("slashZero"), Status::OK + "I Know You I Walked With You Once Upon A Dream\\0");  
    FilesTestManagement::cleanUp();
}

TEST(GetFileTests, noneExistent) {
    FilesTestManagement::createTestDir();
    AddFileCommand* addCommand = BuildCommands::buildAddFileCommand();
    GetFileCommand* getCommand = BuildCommands::buildGetFileCommand();
    addCommand->execute("NONexistentCauseOfSpcesAtTheStart 090909090");
    EXPECT_EQ(getCommand->execute("NONexistent"), Status::NotFound);  
    EXPECT_EQ(getCommand->execute("NON existentForSure"), Status::NotFound);
    EXPECT_EQ(getCommand->execute("    NONexistentCauseOfSpcesAtTheStart"), Status::NotFound);
    FilesTestManagement::cleanUp();
}
