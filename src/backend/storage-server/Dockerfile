FROM gcc:latest AS builder

RUN apt-get update && apt-get install -y cmake

WORKDIR /usr/src/app

COPY . .

RUN mkdir -p build && cd build && cmake .. && make

FROM debian:stable-slim

WORKDIR /usr/src/app

COPY --from=builder /usr/src/app/build/server_app .

ENV APP_DIR=/usr/src/app/storage

RUN mkdir -p $APP_DIR

ENV THREAD_POOL_SIZE=5

EXPOSE 3000

CMD ["./server_app", "3000"]