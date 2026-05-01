-- Sample Insert Queries
INSERT INTO mobiles (brand, model, price, ram, storage, owner_name, reg_no)
VALUES ('Samsung', 'Galaxy S23', 65000, '8GB', '256GB', 'John Doe', 'CS2024001');

INSERT INTO students (name, roll_no, department, year, email, phone)
VALUES ('Alice', 'EC2024005', 'ECE', 2, 'alice@email.com', '9876543210');

-- Retrieval Queries
SELECT * FROM mobiles;
SELECT * FROM students;
SELECT brand, count(*) as count FROM mobiles GROUP BY brand;
