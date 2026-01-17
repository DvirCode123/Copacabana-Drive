FROM gcc:latest

RUN apt-get update && apt-get install -y cmake

WORKDIR /usr/project

COPY . .

WORKDIR /usr/project/tests

RUN mkdir -p build

WORKDIR /usr/project/tests/build

ENV TEST_DIR=/usr/project/tests/build/tmp

RUN cmake .. && make

CMD ["./runTests"]