CREATE DATABASE IF NOT EXISTS final_1531
  CHARACTER SET utf8
  COLLATE utf8_general_ci;

USE final_1531;

DROP TABLE IF EXISTS products;

CREATE TABLE products (
  products_id  INT(4)        UNSIGNED NOT NULL AUTO_INCREMENT,
  prod_image   VARCHAR(200)  NOT NULL,
  prod_code    VARCHAR(50)   NOT NULL,
  prod_name    VARCHAR(100)  NOT NULL,
  prod_price   DECIMAL(5,2)  NOT NULL,
  PRIMARY KEY (products_id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8 COLLATE=utf8_general_ci;


-- Product Type 1: Notebooks (prod_code = 'notebooks')

INSERT INTO products (prod_image, prod_code, prod_name, prod_price) VALUES
('img/nb1.png',      'notebooks', 'Sakura Blossom Notebook',      12.99),
('img/nb2.png',       'notebooks', 'Fluffy Cloud Journal',          9.99),
('img/nb3.png',  'notebooks', 'Strawberry Dreams Notebook',   11.49),
('img/nb4.png',        'notebooks', 'Twinkle Star Diary',           13.99),
('img/nb5.png',        'notebooks', 'Crescent Moon Journal',        10.49),
('img/nb6.png',     'notebooks', 'Rainbow Ruled Notebook',        8.99),


-- Product Type 2: Pens & Markers (prod_code = 'pens')

INSERT INTO products (prod_image, prod_code, prod_name, prod_price) VALUES
('img/pen1.png',     'pens', 'Pastel Gel Pen Set (10pc)',     7.99),
('img/pen2.png',    'pens', 'Glitter Fineliner Set (6pc)',   9.49),
('img/pen3.png',      'pens', 'Blush Brush Markers (8pc)',    11.99),
('img/pen4.png',       'pens', 'Neon Pop Highlighters (5pc)',   6.99),
('img/pen5.png',     'pens', 'Sakura Ballpoint (3pc)',        4.99),
('img/pen6.png',    'pens', 'Rainbow Rollerball Set (7pc)', 10.99),


-- Product Type 3: Stickers & Washi Tape (prod_code = 'stickers')

INSERT INTO products (prod_image, prod_code, prod_name, prod_price) VALUES
('img/st1.png',       'stickers', 'Bunny Boo Sticker Sheet',       3.99),
('img/st2.png',        'stickers', 'Kawaii Food Sticker Pack',       4.49),
('img/st3.png',      'stickers', 'Floral Dream Washi Tape',        5.99),
('img/st4.png',      'stickers', 'Heart Confetti Washi Tape',      5.49),
('img/st5.png',       'stickers', 'Cloud & Rain Sticker Sheet',     3.49),
('img/st6.png',       'stickers', 'Fruity Fun Foil Stickers',       5.99);

-- Verify insert

SELECT prod_code, COUNT(*) AS total FROM products GROUP BY prod_code;
