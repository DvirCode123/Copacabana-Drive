#include <gtest/gtest.h>
#include <sstream>
#include <iostream> 
#include "ConsoleOutput.h" 
#include <string>
using namespace std;

TEST(SpecialCharsSuite, HandlesNewline) {
    ConsoleOutput command;
    testing::internal::CaptureStdout();
    command.displayOutput("lolipop lolipop \n lolipop");
    std::string supposed_output = testing::internal::GetCapturedStdout();
    EXPECT_EQ(supposed_output, "lolipop lolipop \n lolipop\n");
}

TEST(SpecialCharsSuite, SepcialChars) {
    ConsoleOutput command;
    testing::internal::CaptureStdout();
    command.displayOutput("hashtag##$$dollaaaa\\0");
    std::string supposed_output = testing::internal::GetCapturedStdout();
    EXPECT_EQ(supposed_output, "hashtag##$$dollaaaa\\0\n");
}