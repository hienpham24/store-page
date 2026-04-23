-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Apr 23, 2026 at 07:21 AM
-- Server version: 9.1.0
-- PHP Version: 8.3.14

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `final_1531`
--

-- --------------------------------------------------------

--
-- Table structure for table `products`
--

DROP TABLE IF EXISTS `products`;
CREATE TABLE IF NOT EXISTS `products` (
  `products_id` int UNSIGNED NOT NULL AUTO_INCREMENT,
  `prod_image` varchar(200) NOT NULL,
  `prod_code` varchar(50) NOT NULL,
  `prod_name` varchar(100) NOT NULL,
  `prod_price` decimal(5,2) NOT NULL,
  PRIMARY KEY (`products_id`)
) ENGINE=InnoDB AUTO_INCREMENT=19 DEFAULT CHARSET=utf8mb3;

--
-- Dumping data for table `products`
--

INSERT INTO `products` (`products_id`, `prod_image`, `prod_code`, `prod_name`, `prod_price`) VALUES
(1, 'img/nb1.png', 'notebooks', 'Sakura Blossom Notebook', 12.99),
(2, 'img/nb2.png', 'notebooks', 'Fluffy Cloud Journal', 9.99),
(3, 'img/nb3.png', 'notebooks', 'Strawberry Dreams Notebook', 11.49),
(4, 'img/nb4.png', 'notebooks', 'Twinkle Star Diary', 13.99),
(5, 'img/nb5.png', 'notebooks', 'Crescent Moon Journal', 10.49),
(6, 'img/nb6.png', 'notebooks', 'Rainbow Ruled Notebook', 8.99),
(7, 'img/pen1.png', 'pens', 'Pastel Gel Pen Set (10pc)', 7.99),
(8, 'img/pen2.png', 'pens', 'Glitter Fineliner Set (6pc)', 9.49),
(9, 'img/pen3.png', 'pens', 'Blush Brush Markers (8pc)', 11.99),
(10, 'img/pen4.png', 'pens', 'Neon Pop Highlighters (5pc)', 6.99),
(11, 'img/pen5.png', 'pens', 'Sakura Ballpoint (3pc)', 4.99),
(12, 'img/pen6.png', 'pens', 'Cloud Blue Ink Pen', 3.49),
(13, 'img/st1.png', 'stickers', 'Bunny Boo Sticker Sheet', 3.99),
(14, 'img/st2.png', 'stickers', 'Kawaii Food Sticker Pack', 4.49),
(15, 'img/st3.png', 'stickers', 'Floral Dream Washi Tape', 5.99),
(16, 'img/st4.png', 'stickers', 'Heart Confetti Washi Tape', 5.49),
(17, 'img/st5.png', 'stickers', 'Cloud & Rain Sticker Sheet', 3.49),
(18, 'img/st6.png', 'stickers', 'Fruity Fun Foil Stickers', 5.99);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
