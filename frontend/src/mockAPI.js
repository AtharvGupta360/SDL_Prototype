// Mock API for demo when backend isn't available
const mockAPI = {
  login: (username, password) => {
    return Promise.resolve({
      data: {
        success: true,
        user: { username, role: 'developer' }
      }
    });
  },

  uploadCode: (file) => {
    return Promise.resolve({
      data: {
        success: true,
        filename: file.name,
        size: file.size,
        lines: Math.floor(file.size / 50) // Estimate lines
      }
    });
  },

  uploadTestData: (file) => {
    return Promise.resolve({
      data: {
        success: true,
        filename: file.name
      }
    });
  },

  analyze: (filename) => {
    // Generate mock analysis data
    const mockFaults = [
      {
        line_number: 5,
        confidence: 0.92,
        fault_type: 'Null Pointer',
        description: 'Potential null pointer access detected',
        severity: 'High'
      },
      {
        line_number: 12,
        confidence: 0.78,
        fault_type: 'Logic Error',
        description: 'Potential logic error in condition',
        severity: 'Medium'
      },
      {
        line_number: 18,
        confidence: 0.65,
        fault_type: 'Resource Leak',
        description: 'Potential resource leak detected',
        severity: 'Low'
      },
      {
        line_number: 25,
        confidence: 0.88,
        fault_type: 'Boundary Error',
        description: 'Array index may be out of bounds',
        severity: 'High'
      },
      {
        line_number: 31,
        confidence: 0.71,
        fault_type: 'Type Mismatch',
        description: 'Potential type conversion issue',
        severity: 'Medium'
      }
    ];

    const mockCode = `def calculate_division(a, b):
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
    
    print(f"Results: {division_result}")`;

    return Promise.resolve({
      data: {
        success: true,
        analysis: {
          filename,
          total_lines: 32,
          total_faults: mockFaults.length,
          analysis_time: new Date().toISOString(),
          faults: mockFaults,
          code_content: mockCode,
          summary: {
            high_severity: mockFaults.filter(f => f.severity === 'High').length,
            medium_severity: mockFaults.filter(f => f.severity === 'Medium').length,
            low_severity: mockFaults.filter(f => f.severity === 'Low').length,
            avg_confidence: Math.round(mockFaults.reduce((sum, f) => sum + f.confidence, 0) / mockFaults.length * 100)
          }
        }
      }
    });
  },

  generateReport: (analysisData) => {
    return Promise.resolve({
      data: {
        success: true,
        report_filename: `report_${analysisData.filename}_demo.txt`,
        message: 'Demo report generated successfully'
      }
    });
  }
};

export default mockAPI;