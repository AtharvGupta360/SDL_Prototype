# Sample Calculator with Potential Faults
import sys

def calculate_sum(a, b):
    """Add two numbers"""
    return a + b

def calculate_difference(a, b):
    """Subtract two numbers"""
    return a - b

def calculate_product(a, b):
    """Multiply two numbers"""
    return a * b

def calculate_division(a, b):
    """Divide two numbers - potential division by zero"""
    return a / b  # No check for zero division

def calculate_square_root(number):
    """Calculate square root - potential negative number issue"""
    import math
    return math.sqrt(number)  # No check for negative numbers

def get_array_element(arr, index):
    """Get element from array - potential index out of bounds"""
    return arr[index]  # No boundary checking

def process_user_input():
    """Process user input - potential type conversion errors"""
    user_input = input("Enter a number: ")
    number = int(user_input)  # No validation for non-numeric input
    return number

def main():
    """Main function with various potential faults"""
    print("Advanced Calculator")
    
    # Potential null pointer issue
    data = None
    result = data.append(5)  # Calling method on None
    
    # Array operations without bounds checking
    numbers = [1, 2, 3, 4, 5]
    last_element = get_array_element(numbers, 10)  # Index out of bounds
    
    # Division by zero
    a = 10
    b = 0
    division_result = calculate_division(a, b)
    
    # Negative square root
    negative_sqrt = calculate_square_root(-25)
    
    # File operations without error handling
    with open("nonexistent_file.txt", "r") as f:
        content = f.read()
    
    print(f"Results: {division_result}, {negative_sqrt}")

if __name__ == "__main__":
    main()