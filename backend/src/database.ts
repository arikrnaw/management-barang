import mysql from "mysql2/promise";

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "",
  database: process.env.DB_NAME || "manajemen_stok",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export const db = pool;

export const initDatabase = async () => {
  try {
    const connection = await pool.getConnection();

    await connection.query(`
      CREATE TABLE IF NOT EXISTS barang (
        id INT AUTO_INCREMENT PRIMARY KEY,
        nama VARCHAR(255) NOT NULL,
        kode VARCHAR(100) UNIQUE NOT NULL,
        satuan VARCHAR(50) NOT NULL,
        harga_beli DECIMAL(15, 2) NOT NULL DEFAULT 0,
        harga_jual DECIMAL(15, 2) NOT NULL DEFAULT 0,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS stok (
        id INT AUTO_INCREMENT PRIMARY KEY,
        barang_id INT NOT NULL,
        jumlah INT NOT NULL DEFAULT 0,
        updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        FOREIGN KEY (barang_id) REFERENCES barang(id) ON DELETE CASCADE,
        INDEX idx_stok_barang (barang_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await connection.query(`
      CREATE TABLE IF NOT EXISTS transaksi (
        id INT AUTO_INCREMENT PRIMARY KEY,
        barang_id INT NOT NULL,
        jenis ENUM('masuk', 'keluar') NOT NULL,
        jumlah INT NOT NULL,
        harga DECIMAL(15, 2) NOT NULL,
        total DECIMAL(15, 2) NOT NULL,
        keterangan TEXT,
        created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (barang_id) REFERENCES barang(id) ON DELETE CASCADE,
        INDEX idx_transaksi_barang (barang_id),
        INDEX idx_transaksi_created (created_at)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    connection.release();
    console.log("Database initialized successfully");
  } catch (error) {
    console.error("Error initializing database:", error);
    throw error;
  }
};
