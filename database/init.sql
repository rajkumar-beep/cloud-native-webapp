CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100),
  price NUMERIC(10,2),
  category VARCHAR(50)
);

INSERT INTO products VALUES
  (1, 'Laptop', 55000.00, 'electronics'),
  (2, 'Phone',  20000.00, 'electronics'),
  (3, 'Shirt',   1500.00, 'clothing');
