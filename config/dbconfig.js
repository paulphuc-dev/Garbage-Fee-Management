const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3').verbose();
const { app } = require('electron');

const dbPath = path.join(app.getPath('userData'), 'myapp.sqlite');

function initializeDatabase() {
  const dbExists = fs.existsSync(dbPath);  // Kiểm tra xem file cơ sở dữ liệu đã tồn tại chưa

  const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
      console.log('Init database failed:', err.message);  // Chỉ in thông báo lỗi nếu có sự cố
    }else{
      console.log('Init database successfully !'); // Chỉ in ra khi kết nối thành công
    }
  });

  if (!dbExists) {
    // Khi lần đầu, tự tạo bảng mà không thông báo popup hoặc log quá nhiều
    db.serialize(() => {
      // Tạo bảng nếu chưa có
      db.run(`
        CREATE TABLE IF NOT EXISTS PHIEUTHU (
          ID INTEGER PRIMARY KEY AUTOINCREMENT,
          TenChuHo TEXT NOT NULL,
          SoNha TEXT,
          KhuPho TEXT,
          SDTChuHo TEXT,
          Thang1 INTEGER CHECK (Thang1 IN (0, 1)) DEFAULT 0,
          Thang2 INTEGER CHECK (Thang2 IN (0, 1)) DEFAULT 0,
          Thang3 INTEGER CHECK (Thang3 IN (0, 1)) DEFAULT 0,
          Thang4 INTEGER CHECK (Thang4 IN (0, 1)) DEFAULT 0,
          Thang5 INTEGER CHECK (Thang5 IN (0, 1)) DEFAULT 0,
          Thang6 INTEGER CHECK (Thang6 IN (0, 1)) DEFAULT 0,
          Thang7 INTEGER CHECK (Thang7 IN (0, 1)) DEFAULT 0,
          Thang8 INTEGER CHECK (Thang8 IN (0, 1)) DEFAULT 0,
          Thang9 INTEGER CHECK (Thang9 IN (0, 1)) DEFAULT 0,
          Thang10 INTEGER CHECK (Thang10 IN (0, 1)) DEFAULT 0,
          Thang11 INTEGER CHECK (Thang11 IN (0, 1)) DEFAULT 0,
          Thang12 INTEGER CHECK (Thang12 IN (0, 1)) DEFAULT 0,
          Nam INTEGER
        );
      `, (err) => {
        if (err) {
          console.error('Lỗi tạo bảng:', err.message); // In ra lỗi nếu có
        }
      });

      // Thêm dữ liệu mẫu mà không cần log ra console
      const insertData = `
        INSERT INTO PHIEUTHU (
          TenChuHo, SoNha, KhuPho, SDTChuHo,
          Thang1, Thang2, Thang3, Thang4, Thang5, Thang6,
          Thang7, Thang8, Thang9, Thang10, Thang11, Thang12, Nam
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);
      `;
      
      const data = [
        ['Nguyễn Đức Anh', '123', 'KP1', '0901234567', 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2025],
        ['Nguyễn Thiên Phúc', '456', 'KP2', '0987654321', 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2025],
        ['Đặng Chí Bảo', '789', 'KP3', '0911223344', 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2025],
        ['Nguyễn Đức Anh', '123', 'KP1', '0901234567', 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2026],
        ['Nguyễn Thiên Phúc', '456', 'KP2', '0987654321', 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2026],
        ['Đặng Chí Bảo', '789', 'KP3', '0911223344', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 2026],
        ['Nguyễn Đức Anh', '123', 'KP1', '0901234567', 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 2027],
        ['Nguyễn Thiên Phúc', '456', 'KP2', '0987654321', 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 2027],
        ['Đặng Chí Bảo', '789', 'KP3', '0911223344', 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2027]
      ];

      data.forEach((item) => {
        db.run(insertData, item, (err) => {
          if (err) {
            console.error('Lỗi thêm dữ liệu:', err.message); // In ra lỗi nếu có
          }else {
            console.log('Import data successfully !'); // Chỉ in ra khi thêm dữ liệu thành công
          }
        });
      });
    });
  }

  return db;
}
module.exports = initializeDatabase;