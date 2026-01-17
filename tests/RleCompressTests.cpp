#include <gtest/gtest.h>
#include "RLEcompress.h"

TEST(RLECompressTests, BasicCompression) {
    // Test basic RLE compression functionality with simple inputs

    RLECompress rle;
    std::string input = "aaabbbcccaaa";
    std::string expectedOutput = "a3 b3 c3 a3 ";
    std::string actualOutput = rle.Compress(input);
    EXPECT_EQ(expectedOutput, actualOutput);

    std::string input2 = "abcd";
    std::string expectedOutput2 = "a1 b1 c1 d1 ";
    std::string actualOutput2 = rle.Compress(input2);
    EXPECT_EQ(expectedOutput2, actualOutput2);

    std::string input3 = "aaaaa";
    std::string expectedOutput3 = "a5 ";
    std::string actualOutput3 = rle.Compress(input3);
    EXPECT_EQ(expectedOutput3, actualOutput3);
}

TEST(RLECompressTests, BasicDecompression) {
    // Test basic RLE decompression functionality with simple inputs

    RLECompress rle;
    std::string input = "a3 b3 c3 a3 ";
    std::string expectedOutput = "aaabbbcccaaa";
    std::string actualOutput = rle.Decompress(input);
    EXPECT_EQ(expectedOutput, actualOutput);

    std::string input2 = "a1 b1 c1 d1 ";
    std::string expectedOutput2 = "abcd";
    std::string actualOutput2 = rle.Decompress(input2);
    EXPECT_EQ(expectedOutput2, actualOutput2);

    std::string input3 = "a5 ";
    std::string expectedOutput3 = "aaaaa";
    std::string actualOutput3 = rle.Decompress(input3);
    EXPECT_EQ(expectedOutput3, actualOutput3);
}

TEST(RLECompressTests, EmptyString) {
    RLECompress rle;

    std::string input = "";
    std::string expectedOutput = "";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ(expectedOutput, rle.Decompress(input));
}

TEST(RLECompressTests, SingleCharacter) {
    RLECompress rle;

    std::string input = "a";
    std::string expectedOutput = "a1 ";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ("a", rle.Decompress(expectedOutput));
}

TEST(RLECompressTests, NoRepeatingCharacters) {
    RLECompress rle;

    std::string input = "abcdef";
    std::string expectedOutput = "a1 b1 c1 d1 e1 f1 ";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ("abcdef", rle.Decompress(expectedOutput));
}

TEST(RLECompressTests, AllCharactersSame) {
    RLECompress rle;

    std::string input = "zzzzzz";
    std::string expectedOutput = "z6 ";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ("zzzzzz", rle.Decompress(expectedOutput));
}

TEST(RLECompressTests, StringWithNumbers) {
    RLECompress rle;

    std::string input = "aa11bb22";
    std::string expectedOutput = "a2 12 b2 22 ";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ("aa11bb22", rle.Decompress(expectedOutput));
}

TEST(RLECompressTests, SpecialCharacters) {
    RLECompress rle;

    std::string input = "!!@@##$$";
    std::string expectedOutput = "!2 @2 #2 $2 ";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ("!!@@##$$", rle.Decompress(expectedOutput));
}

TEST(RLECompressTests, LongString) {
    RLECompress rle;

    std::string input = std::string(1000, 'a') + std::string(500, 'b');
    std::string expectedOutput = "a1000 b500 ";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ(input, rle.Decompress(expectedOutput));
}

TEST(RLECompressTests, AlternatingCharacters) {
    RLECompress rle;

    std::string input = "ababababab";
    std::string expectedOutput = "a1 b1 a1 b1 a1 b1 a1 b1 a1 b1 ";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ("ababababab", rle.Decompress(expectedOutput));
}

TEST(RLECompressTests, StringOnlyNumbers) {
    RLECompress rle; 

    std::string input = "111222333";
    std::string expectedOutput = "13 23 33 ";
    EXPECT_EQ(expectedOutput, rle.Compress(input));
    EXPECT_EQ("111222333", rle.Decompress(expectedOutput));
}

TEST(RLECompressTests, InvalidDecompression) {
    RLECompress rle;

    // Invalid format: missing counts
    std::string input = "a3 b2 c";
    EXPECT_THROW(rle.Decompress(input), std::exception);

    // Invalid format: missing counts
    input = "a3 bx c2";
    EXPECT_THROW(rle.Decompress(input), std::exception);
    
    // Invalid format: negative counts
    input = "a-3 b2 c2";
    EXPECT_THROW(rle.Decompress(input), std::exception);

    // Invalid format: zero counts
    input = "a0 b2 c2";
    EXPECT_THROW(rle.Decompress(input), std::exception);

    // Invalid format: no space separation
    input = "a3b2c2";
    EXPECT_THROW(rle.Decompress(input), std::exception);
}