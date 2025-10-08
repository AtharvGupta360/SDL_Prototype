// Sample Java LinkedList with Potential Faults
public class LinkedList {
    private Node head;
    private int size;

    // Node class
    private static class Node {
        int data;
        Node next;
        
        Node(int data) {
            this.data = data;
            this.next = null;
        }
    }
    
    public LinkedList() {
        this.head = null;
        this.size = 0;
    }
    
    // Insert at beginning - potential null pointer issues
    public void insertFirst(int data) {
        Node newNode = new Node(data);
        newNode.next = head;
        head = newNode;
        size++;
    }
    
    // Insert at specific position - no bounds checking
    public void insertAt(int index, int data) {
        Node newNode = new Node(data);
        Node current = head;
        
        // No validation for negative index or index > size
        for (int i = 0; i < index - 1; i++) {
            current = current.next; // Potential null pointer exception
        }
        
        newNode.next = current.next;
        current.next = newNode;
        size++;
    }
    
    // Delete node - potential null pointer issues
    public void deleteNode(int data) {
        Node current = head;
        Node previous = null;
        
        // No check if list is empty
        while (current.data != data) { // Null pointer if current is null
            previous = current;
            current = current.next;
        }
        
        if (previous == null) {
            head = current.next;
        } else {
            previous.next = current.next;
        }
        size--;
    }
    
    // Find element - potential infinite loop
    public boolean contains(int data) {
        Node current = head;
        while (current != null) {
            if (current.data == data) {
                return true;
            }
            // Missing: current = current.next; - infinite loop potential
        }
        return false;
    }
    
    // Get element at index - no bounds checking
    public int get(int index) {
        Node current = head;
        for (int i = 0; i < index; i++) {
            current = current.next; // Potential null pointer
        }
        return current.data;
    }
    
    // Array conversion with potential memory issues
    public int[] toArray() {
        int[] array = new int[size];
        Node current = head;
        int index = 0;
        
        while (current != null) {
            array[index] = current.data;
            current = current.next;
            index++; // No check for array bounds
        }
        
        return array;
    }
    
    // Display method with potential null pointer
    public void display() {
        Node current = head;
        System.out.print("List: ");
        
        while (current != null) {
            System.out.print(current.data + " ");
            current = current.next;
        }
        System.out.println();
        
        // Potential issue: accessing size without null check
        System.out.println("Size: " + size);
    }
    
    // Main method with various fault scenarios
    public static void main(String[] args) {
        LinkedList list = new LinkedList();
        
        // Test insertions
        list.insertFirst(10);
        list.insertFirst(20);
        list.insertFirst(30);
        
        // Potential index out of bounds
        list.insertAt(10, 40); // Index > size
        
        // Potential null pointer in delete
        list.deleteNode(50); // Element doesn't exist
        
        // Potential array index out of bounds
        int element = list.get(100); // Index > size
        
        // Test the infinite loop method
        boolean found = list.contains(25);
        
        list.display();
    }
}