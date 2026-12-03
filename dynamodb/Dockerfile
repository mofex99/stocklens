FROM amazon/dynamodb-local:latest

USER root

RUN mkdir -p /home/dynamodblocal/data && \
    chown -R 1000:1000 /home/dynamodblocal/data

USER 1000:1000