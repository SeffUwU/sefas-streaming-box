FROM node:18

RUN apt-get -y update
RUN apt-get -y upgrade
RUN apt-get install -y ffmpeg

WORKDIR /app

COPY package*.json /app/

RUN yarn

COPY . .

RUN yarn build