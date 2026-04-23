<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');

require_once '../db-connection/connect.php';

$type = isset($_GET['type']) ? $conn->real_escape_string($_GET['type']) : '';

if ($type && $type !== 'all') {
    $sql = "SELECT * FROM products WHERE prod_code = '$type' ORDER BY products_id ASC";
} else {
    $sql = "SELECT * FROM products ORDER BY prod_code ASC, products_id ASC";
}

$result = $conn->query($sql);

$products = [];
if ($result && $result->num_rows > 0) {
    while ($row = $result->fetch_assoc()) {
        $products[] = $row;
    }
}

echo json_encode($products);
$conn->close();
?>