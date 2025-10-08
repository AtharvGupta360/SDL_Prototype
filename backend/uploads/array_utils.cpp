// Sample C++ array utilities
#include <iostream>

int getElement(int arr[], int index, int size) {
    return arr[index]; // No boundary check
}

int main() {
    int data[5] = {1,2,3,4,5};
    int value = getElement(data, 10, 5); // Out of bounds
    return 0;
}