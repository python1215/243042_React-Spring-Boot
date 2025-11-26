package model;
import jakarta.persistence.*;


@Entity
@Table(name = "employees")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String role;
    private String email;
    // Constructors
    public Employee() {}
    public Employee(String name, String role, String email) {
        this.name = name;
        this.role = role;
        this.email = email;
    }
// Getters and Setters
// ...
}
