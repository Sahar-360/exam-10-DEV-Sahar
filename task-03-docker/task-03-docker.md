# Task 03 - Docker

## Part 1

Examine https://hub.docker.com/r/wernight/funbox and perform the following steps:

1. Run the latest version of wernight/funbox, specifically the `bb` option, and add a screenshot of it running below.

```
Your screenshot here
```

2. How can you run the container with a custom name?

```
Your command here
```

3. How can you run the container in detached mode?

```
Your command here
```

## Part 2

Examine https://hub.docker.com/r/sevenajay/mario and perform the following steps:

1. Run the latest version of the mario container, and paste the output of `docker ps` and `docker logs <container_id>`.

```
Your output here
```

2. Add a screenshot of your browser showing the game.

```
Your screenshot here
```

3. View the logs of the running image and paste the output below.

```
Your output here
```

4. Run `bash` in the container and list the contents of the `/usr/src/app` directory. With that, list the contents of `/usr/share/nginx/html` directory and paste the output below.

```
Your output here
```


## Part 3

1. Examine the terminal output below and explain it in your own words.

```
$ docker ps -a
CONTAINER ID   IMAGE                      COMMAND                   CREATED             STATUS                         PORTS                  NAMES
72485f3b1565   sevenajay/mario            "/docker-entrypoint.…"    2 minutes ago       Created                                               mariogame
20787e3e8ced   sevenajay/mario            "/docker-entrypoint.…"    About an hour ago   Up About an hour               0.0.0.0:8080->80/tcp   magical_einstein
8feb557f9434   docker/doodle              "/halloween"              About an hour ago   Exited (0) About an hour ago                          halloweenthingy
3bcb0e1020cf   docker/doodle              "/halloween"              About an hour ago   Exited (0) About an hour ago                          sweet_borg
fa7b2b8f7669   docker/doodle:halloween    "/halloween"              2 hours ago         Exited (0) 2 hours ago                                gifted_khayyam
3063f34ddf8e   dyego/snake-game           "/bin/sh -c \"./_bin/…"   2 hours ago         Exited (0) 2 hours ago                                funny_mccarthy
```

```
Your explanation here
```

2. Examine the terminal output below and explain it in your own words.

```
$ docker images
REPOSITORY            TAG             IMAGE ID       CREATED         SIZE
catthehacker/ubuntu   act-latest      0fbcdbe238bf   7 weeks ago     1.47GB
sevenajay/mario       latest          44dcd621b327   13 months ago   215MB
docker/doodle         halloween       72362695dd27   5 years ago     4.28MB
docker/doodle         halloween2019   72362695dd27   5 years ago     4.28MB
docker/doodle         latest          72362695dd27   5 years ago     4.28MB
dyego/snake-game      latest          97b9447a34ec   7 years ago     300MB
```
