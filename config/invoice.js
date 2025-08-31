const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const { remote } = require('electron');

class Invoice {
  constructor(dbPath) {
    this.db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error('Không thể kết nối database:', err.message);
        this.error = 'Không thể kết nối database: ' + err.message;
      } else {
        console.log('Connected to database !');
        this.error = null;
      }
    });
  }

  async getAllInvoice(year) {
    return new Promise((resolve) => {
      if (this.error) {
        resolve({ success: false, message: this.error, data: [] });
        return;
      }
      const sql = `SELECT * FROM PHIEUTHU WHERE Nam = ?`;
      this.db.all(sql, [year], (err, rows) => {
        if (err) {
          console.log("Query error:", err.message);
          resolve({ success: false, message: 'Lỗi truy vấn: ' + err.message, data: [] });
        } else {
          console.log("Query success:", rows);
          resolve({ success: true, message: 'Lấy danh sách thành công.', data: rows });
        }
      });
    });
  }

  // (Tuỳ chọn) Thêm các phương thức khác như addUser(), deleteUser() ở đây
}

module.exports = Invoice;
