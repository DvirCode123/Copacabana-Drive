#ifndef CLIENTSERVERBUILDER_H
#define CLIENTSERVERBUILDER_H

#include <ServerApp.h>
#include <ClientApp.h>


class ClientServerBuilder {
    public:
        ClientApp getClient();
        static void startServer(int port);
};

#endif