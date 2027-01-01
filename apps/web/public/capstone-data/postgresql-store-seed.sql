-- بذرة متجر تعليمية متوافقة مع PostgreSQL وSQLite للتدريب المحلي.
CREATE TABLE products (id INTEGER PRIMARY KEY, name TEXT NOT NULL, price NUMERIC NOT NULL CHECK (price >= 0), stock INTEGER NOT NULL CHECK (stock >= 0));
CREATE TABLE orders (id INTEGER PRIMARY KEY, customer TEXT NOT NULL, created_on TEXT NOT NULL);
CREATE TABLE order_items (
  order_id INTEGER NOT NULL REFERENCES orders(id),
  product_id INTEGER NOT NULL REFERENCES products(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  PRIMARY KEY (order_id, product_id)
);
INSERT INTO products VALUES (1,'Keyboard',49,20),(2,'Mouse',25,35),(3,'Monitor',199,8),(4,'Cable',9,100);
INSERT INTO orders VALUES (1,'customer-1','2026-11-02'),(2,'customer-2','2026-11-09'),(3,'customer-3','2026-11-15');
INSERT INTO order_items VALUES (1,1,1),(1,2,1),(2,3,1),(3,4,3),(3,2,1);
