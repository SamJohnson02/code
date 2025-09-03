#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <sys/types.h>
#include <sys/wait.h>

int main() {

    pid_t pid = 0;
    int status;
    char input[1000];
    char cwd[1000];

    getcwd(cwd, 1000);
    printf("%s$ ", cwd);
    fgets(input, 1000, stdin);
    size_t len = strlen(input);

    char* argv[1000];
    int i = 0;
    int count = 1;
    argv[i] = strtok(input, "|");
    while (argv[i] != NULL) {
        i++;
        count++;
        argv[i] = strtok(NULL, "|");
    }

    printf("1: %s\n",argv[0]);
    printf("2: %s\n",argv[1]);
    printf("3: %s\n",argv[2]);
    printf("4: %s\n",argv[3]);

    int stdin_bak = dup(STDIN_FILENO);
    int stdout_bak = dup(STDOUT_FILENO);

    int pipefd[2];

    for (int i = 0; i < count; i++ ) {

        if (i < count) {

            if (pipe(pipefd) < 0) {
                perror("pipe");
                exit(EXIT_FAILURE);
            }

            dup2(pipefd[1], STDOUT_FILENO);

            pid_t pid = fork();

            if (pid == -1) {
                perror("fork");
                return EXIT_FAILURE;
            }

            if (pid == 0) {
                if (execvp(argv[i], argv) < 0) {
                    perror("execvp");
                    printf("here");
                    exit(EXIT_FAILURE);
                }
                exit(0);
            }
            else {
                int status = 0;
                waitpid(pid, &status, 0);
                return status;
            }

            dup2(pipefd[0], STDIN_FILENO);

            close(pipefd[1]);
            close(pipefd[0]);

        }

        dup2(stdout_bak, STDOUT_FILENO);

        pid_t pid = fork();

        if (pid == -1) {
            perror("fork");
            return EXIT_FAILURE;
        }

        if (pid == 0) {
            if (execvp(argv[i], argv) < 0) {
                perror("execvp");
                printf("here");
                exit(EXIT_FAILURE);
            }
            exit(0);
        }
        else {
            int status = 0;
            waitpid(pid, &status, 0);
            return status;
        }

        dup2(stdin_bak, STDIN_FILENO);
        dup2(stdout_bak, STDOUT_FILENO);

        close(stdin_bak);
        close(stdout_bak);

    }


    return 0;
}
