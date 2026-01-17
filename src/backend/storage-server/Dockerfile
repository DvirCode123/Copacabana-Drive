FROM gcc:latest

RUN apt-get update && apt-get install -y cmake python3

WORKDIR /usr/src/app

COPY . .

RUN mkdir -p build

WORKDIR /usr/src/app/build

RUN mkdir -p storage

ENV APP_DIR=/usr/src/app/build/storage
ENV THREAD_POOL_SIZE=5

RUN cmake .. && make

EXPOSE 3000

CMD ["./server_app", "3000"]