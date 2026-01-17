#include <gtest/gtest.h>
#include <string>
#include <iostream>

#include "ClientServerBuilder.h"
#include "ServerApp.h"
#include "SocketFactory.h"
#include "SocketInput.h"
#include "SocketOutput.h"
#include "commands/Status.h" 

TEST(Server, MultipleClients) {
    int port = 12345;

    ClientServerBuilder::startServer(port);
    SocketFactory* factory = new SocketFactory();
    
    int client1 = factory->createClientSocket("127.0.0.1", port);
    int client2 = factory->createClientSocket("127.0.0.1", port);
    int client3 = factory->createClientSocket("127.0.0.1", port);

    ASSERT_GT(client1, 0);
    ASSERT_GT(client2, 0);
    ASSERT_GT(client3, 0);

    IInput* input1 = factory->createInputSocket(client1);
    IInput* input2 = factory->createInputSocket(client2);
    IInput* input3 = factory->createInputSocket(client3);

    IOutput* output1 = factory->createOutputSocket(client1);
    IOutput* output2 = factory->createOutputSocket(client2);
    IOutput* output3 = factory->createOutputSocket(client3);

    std::string commands[3][3] = {
        {"Post pop pop", "Post nim nim", "post lul lul"},
        {"get pop",      "get nim",      "get lul"}, 
        {"search p",     "search n",     "search l"}
    };

    std::string output[3][3] = {
        {Status::Created, Status::Created, Status::Created},
        {Status::OK + "pop", Status::OK + "nim", Status::OK + "lul"}, 
        {Status::OK + "pop", Status::OK + "nim", Status::OK + "lul"}
    };

    for(int i = 0; i < 3; i++){
        output1->displayOutput(commands[i][0]);
        EXPECT_EQ(input1->getInput(), output[i][0]);

        output2->displayOutput(commands[i][1]);
        EXPECT_EQ(input2->getInput(), output[i][1]);

        output3->displayOutput(commands[i][2]);
        EXPECT_EQ(input3->getInput(), output[i][2]); 
    }
}

TEST(Server, LongMessage) {
    int port = 12346;

    ClientServerBuilder::startServer(port);
    SocketFactory* factory = new SocketFactory(); 

    int client1 = factory->createClientSocket("127.0.0.1", port);
    
    std::string longStory = "Blorfington splanglewump decided on a gleeble morning that the frandulated snozzberries must be reorganized into a triumphant parade of quibbles. Flernadoodles across the land celebrated by tapdancing on jellybean rooftops, shouting “Hooray for the wibblesnaps!” at passing tumblephones. The mayor of Snorbleton, Sir Cranklefump the Third, declared it a national holiday of spectral kazoo enthusiasm. Every citizen was required to hum exactly fourteen and a half notes of the “Zizzlefry Anthem” backwards while balancing a marmalade toaster on their elbow. Nobody quite understood why marmalade needed a toaster, especially one that glowed chartreuse and whispered motivational quotes to confused hamsters, but the law was the law. Across the snickerfluff plains, quagglebeasts marched in synchronized squiggliness, honoring the sacred art of unintentional wobblecraft. Children gathered rubber crocodiles and flung them into the Foofle River, where they instantly turned into philosophical marshmallows that pondered the meaning of being delicious. Professor Jibberkrantz, the foremost expert in squibble-dynamics, gave a triumphant lecture about the oscillating properties of highly caffeinated pudding. He insisted that the universe itself was held together by microscopic giggles and that anyone who sneezed three times in a row accidentally summoned temporary parallel universes populated entirely by polite dust bunnies. These bunnies wore pocket watches made of recycled unicorn gigabytes, always ensuring they arrived fashionably early to existential crises. Meanwhile, the royal pigeons of Blopshire took flight to deliver important messages about cheese democracy to the faraway kingdom of Noodlecliff. The scrolls they carried held the secrets of advanced queso engineering, including the precise curvature necessary for a cheddar-based catapult. Knights clad in asparagus armor pledged their loyalty to the dairy revolution, chanting “Curds and glory!” as they marched to battle atop giant, mildly annoyed turtles. In the bustling marketplace of Snarf City, vendors sold glitter-infused socks that played lullabies to your feet, alongside self-aware teacups that asked customers for their life aspirations before allowing themselves to be purchased. The Sock Bard, a renowned poet of cotton persuasion, recited epic sonnets about mismatched fashion rebellion. Every stanza was accompanied by a dramatic wiggle of his left toe, which critics claimed symbolized the eternal struggle between laundry day and freedom. On the outskirts of the kingdom, the Great Blibber Tree stretched its neon polka-dotted branches into the sky, offering shade to weary travelers and moonlighting as a licensed therapist. Its leaves rustled gently, whispering affirmations like, “You are valid, even if you can’t whistle properly.” Beneath it, a lonely trouser ferret played harmonica melodies about lost buttons and the dreams of pocket lint. As twilight approached, the Wooble Clock Tower rang its bells, producing a delightful noise reminiscent of synchronized hiccups from caffeinated kittens. The soundwaves rippled across the land, causing all sentient jelly to wobble in respectful salute. The Jelly Council, composed of twelve highly educated gelatinous diplomats, then convened to update the constitution on wiggle rights. High above, the majestic Snorkleblimp cruised through peppermint-scented clouds, piloted by Captain Fluffernoodle, who wore aviator goggles made of crystallized optimism. Passengers lounged in velvety comfort aboard the vessel, sipping fizzy pineapple tea and gossiping about scandalous rumors — such as whether the Queen’s pet teapot truly had a secret identity as a disco superstar named “Teafunk 3000.” Deep within the subterranean labyrinth of the Zibbity Mines, adventurous miners harvested laughter crystals, the primary fuel source for silly engines powering the entire region. Without laughter crystals, the great giggle generators would cease, leaving the townsfolk tragically serious and incapable of spontaneous dance battles. The Miners’ Union organized regular tickle breaks to maintain morale and productivity, ensuring the supply levels never dwindled. The annual Festival of Confused Bananas kicked off as headlining participants attempted to perform synchronized swimming routines despite being neither synchronized nor capable of swimming. Spectators applauded politely as the bananas slipped, rolled, and embraced the chaos of uneven choreography. Award judges debated intensely, awarding bonus points for expressive peeling. In the center ring of the festival grounds, the distinguished Dr. Quackles McSnort presented his latest invention — the Transdimensional Bubblegum Whirligig. The machine promised to revolutionize casual snacking by allowing gum chewers to briefly exist in three places at once. Test subjects reported minor side effects, such as existential echoing and the feeling of having too many elbows. The night concluded with a spectacular fireworks display of glowing tapioca pearls that exploded into shapes of abstract enthusiasm. Everyone cheered wildly except for the Grumble Gnome, who insisted loudly that fun was overrated. The crowd responded by gifting him a sparkly frown warmer, which only angered him further and caused his nose to glow slightly blue. Little did they know that this was merely the beginning of the Great Snizzle Era, during which the harmonious absurdity of life reached unprecedented heights. Frolicking through the horizon, hope arrived wearing oversized jelly shoes, ready to slip, slide, and giggle into tomorrow.";
    IInput* input = factory->createInputSocket(client1);
    IOutput* output = factory->createOutputSocket(client1);

    output->displayOutput("post story " + longStory);
    
    std::string response = input->getInput();
    EXPECT_EQ(response, Status::Created);

    output->displayOutput("get story");
    std::string expectedResponse = Status::OK + longStory;
    
    EXPECT_EQ(input->getInput(), expectedResponse);
}
