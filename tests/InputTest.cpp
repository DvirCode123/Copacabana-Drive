#include <gtest/gtest.h>
#include <sstream>
#include <iostream> 
#include "ConsoleInput.h" 

TEST(SpecialCharsSuite, HandlesSpecialCharsAndNewline) {
    ConsoleInput ti; 
    
    //puts wanted string int buffer
    std::istringstream InputFTest("hi  * &   aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa\r\n dontgethere");
    
    //save the original buffer
    std::streambuf* realCin = std::cin.rdbuf(InputFTest.rdbuf());

    //gets input from getinput function
    std::string chack;
    chack = ti.getInput();
    
    //puts the original buffer back
    std::cin.rdbuf(realCin);
    
    //compering the string we got from get input to the wanted string
    EXPECT_EQ(chack, "hi  * &   aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa");
}