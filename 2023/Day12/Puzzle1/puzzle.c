#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#include <ctype.h>
FILE *fptr;

int main() {
    fptr = fopen("input.txt", "r"); 

    int sum = 0;

    char phrase[300];
    while (fgets(phrase, 300, fptr)) // For each row
    {
        if(phrase[strlen(phrase)-1] == '\n'){
            phrase[strlen(phrase)-1] = '\0';
        }   

        // Save records & numbers
        char *numbersStr = strstr(phrase, " ")+1;
        char *records = strtok(phrase, " ");

        printf("Records: %s\n",records);
        printf("Numbers: %s\n",numbersStr);

        // Convert numbers to int and save into array
        int *numbers = (int *)malloc(sizeof(int));
        int n = 0;
        char *stateNumbers;
        
        char *numberStr = strtok_r(numbersStr, ",", &stateNumbers);
        while(numberStr != NULL){
            if(n!=0){
                numbers = (int *)realloc(numbers, n*sizeof(int));
            }

            int number = atoi(numberStr);
            numbers[n] = number;
            // printf("Number: %d\n", numbers[n]);
            n++;
            numberStr = strtok_r(NULL, ",", &stateNumbers);
        }
        
        int nArrangements = 0;
        int count, number, next;
        char copyRecords[strlen(records)];

        for (int i = 0; i < strlen(records); i++) // for each sub row of records
        {
            strcpy(copyRecords, records); 
            for (int j = 0; j < strlen(numbers); j++){ // for each number
                count = 0;
                number = numbers[j];
                next = copyRecords[j+1];

                while (count < number && next == '.')
                {
                    count++;
                    if (count == number && next == '.'){
                        j++;
                        count++;
                        break;
                    } else if (count == number && next == '?'){
                        copyRecords[j+1] = '.';
                        j++;
                        count++;
                        break;
                    } else {
                        break;
                    }
                }
                
            }
        }
        

        free(numbers);
    }
    
    printf("SUm: %d\n",sum);

    fclose(fptr);
}