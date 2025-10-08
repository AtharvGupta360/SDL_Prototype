// Sample C++ Array Utilities with Boundary Issues
#include <iostream>
#include <vector>
#include <cstring>

class ArrayUtils {
private:
    int* data;
    int size;
    int capacity;

public:
    // Constructor with potential memory issues
    ArrayUtils(int initialSize) {
        size = initialSize;
        capacity = initialSize;
        data = new int[capacity]; // No check for allocation failure
        
        // Initialize without bounds checking
        for (int i = 0; i <= size; i++) { // Off-by-one error
            data[i] = 0;
        }
    }
    
    // Destructor - potential double delete
    ~ArrayUtils() {
        delete[] data;
        delete[] data; // Double delete - undefined behavior
    }
    
    // Add element without capacity checking
    void addElement(int element) {
        data[size] = element; // No capacity check
        size++;
    }
    
    // Get element without bounds checking
    int getElement(int index) {
        return data[index]; // No bounds validation
    }
    
    // Set element without bounds checking
    void setElement(int index, int value) {
        data[index] = value; // No bounds validation
    }
    
    // Copy array with potential buffer overflow
    void copyFrom(int* source, int sourceSize) {
        // No size validation - potential overflow
        for (int i = 0; i < sourceSize; i++) {
            data[i] = source[i];
        }
        size = sourceSize; // Size might exceed capacity
    }
    
    // String operations with buffer overflow potential
    void processString(char* input) {
        char buffer[10];
        strcpy(buffer, input); // No bounds checking - buffer overflow
        
        // Process buffer without length validation
        for (int i = 0; i < strlen(input); i++) {
            buffer[i] = toupper(buffer[i]);
        }
    }
    
    // Array sorting with potential access violations
    void bubbleSort() {
        for (int i = 0; i < size; i++) {
            for (int j = 0; j < size; j++) { // Should be size-1
                if (data[j] > data[j + 1]) { // Potential out of bounds
                    // Swap elements
                    int temp = data[j];
                    data[j] = data[j + 1];
                    data[j + 1] = temp;
                }
            }
        }
    }
    
    // Binary search with potential infinite loop
    int binarySearch(int target) {
        int left = 0;
        int right = size;
        
        while (left < right) {
            int mid = (left + right) / 2;
            
            if (data[mid] == target) {
                return mid;
            } else if (data[mid] < target) {
                left = mid; // Should be mid + 1 - potential infinite loop
            } else {
                right = mid - 1;
            }
        }
        
        return -1; // Not found
    }
    
    // Memory operations with potential leaks
    int* createSubArray(int start, int end) {
        int* subArray = new int[end - start]; // No validation of parameters
        
        for (int i = start; i < end; i++) {
            subArray[i - start] = data[i]; // Potential out of bounds
        }
        
        return subArray; // Caller must delete - potential memory leak
    }
    
    // Display with potential null pointer access
    void display() {
        std::cout << "Array contents: ";
        for (int i = 0; i <= size; i++) { // Off-by-one error
            std::cout << data[i] << " "; // Potential out of bounds
        }
        std::cout << std::endl;
    }
};

// Global function with stack overflow potential
int recursiveSum(int n) {
    if (n == 0) {
        return 0;
    }
    return n + recursiveSum(n - 1); // No check for negative n - infinite recursion
}

// Main function with various fault scenarios
int main() {
    // Create array with potential issues
    ArrayUtils* utils = new ArrayUtils(5);
    
    // Add elements beyond capacity
    for (int i = 0; i < 10; i++) {
        utils->addElement(i); // Potential buffer overflow
    }
    
    // Access out of bounds elements
    int element = utils->getElement(100); // Out of bounds access
    
    // Buffer overflow in string processing
    char longString[100] = "This is a very long string that will overflow the buffer";
    utils->processString(longString);
    
    // Potential infinite recursion
    int sum = recursiveSum(-5); // Negative input
    
    // Create sub-array without proper cleanup
    int* subArray = utils->createSubArray(2, 8); // Memory leak
    
    // Sort array with potential out of bounds access
    utils->bubbleSort();
    
    // Search with potential infinite loop
    int index = utils->binarySearch(5);
    
    // Display with out of bounds access
    utils->display();
    
    // Delete object (will cause double delete in destructor)
    delete utils;
    
    std::cout << "Program completed" << std::endl;
    return 0;
}