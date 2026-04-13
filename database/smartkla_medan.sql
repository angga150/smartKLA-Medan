-- Create Database
CREATE DATABASE IF NOT EXISTS smartkla_medan;
USE smartkla_medan;

-- 1. Table districts
CREATE TABLE districts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    code VARCHAR(20) UNIQUE,
    level ENUM('Pratama', 'Madya', 'Nindya', 'Utama') DEFAULT 'Pratama',
    score DECIMAL(5,2) DEFAULT 0,
    target_score DECIMAL(5,2) DEFAULT 85,
    status ENUM('danger', 'warning', 'success') DEFAULT 'danger',
    total_cases INT DEFAULT 0,
    total_schools INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 2. Table schools
CREATE TABLE schools (
    id INT PRIMARY KEY AUTO_INCREMENT,
    district_id INT NOT NULL,
    name VARCHAR(200) NOT NULL,
    npsn VARCHAR(10) UNIQUE,
    address TEXT,
    total_students INT DEFAULT 0,
    kla_score DECIMAL(5,2) DEFAULT 0,
    status ENUM('danger', 'warning', 'success') DEFAULT 'warning',
    principal_name VARCHAR(100),
    phone VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE CASCADE
);

-- 3. Table children
CREATE TABLE children (
    id INT PRIMARY KEY AUTO_INCREMENT,
    school_id INT NOT NULL,
    district_id INT,
    user_id INT NULL,
    name VARCHAR(100),
    grade VARCHAR(10),
    class VARCHAR(10),
    nik VARCHAR(16) UNIQUE,
    birth_date DATE,
    gender ENUM('L', 'P'),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE SET NULL
);

-- 4. Table users
CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role ENUM('admin', 'kecamatan', 'sekolah', 'anak') NOT NULL,
    district_id INT NULL,
    school_id INT NULL,
    child_id INT NULL,
    is_active BOOLEAN DEFAULT TRUE,
    last_login TIMESTAMP NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE SET NULL,
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE SET NULL,
    FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE SET NULL
);

-- 5. Table reports
CREATE TABLE reports (
    id INT PRIMARY KEY AUTO_INCREMENT,
    child_id INT NULL,
    school_id INT NOT NULL,
    district_id INT NOT NULL,
    type ENUM('bullying', 'kekerasan_fisik', 'kekerasan_verbal', 'pelecehan', 'lingkungan', 'fasilitas') NOT NULL,
    description TEXT NOT NULL,
    evidence_url VARCHAR(255) NULL,
    is_anonymous BOOLEAN DEFAULT TRUE,
    priority ENUM('high', 'medium', 'low') DEFAULT 'medium',
    status ENUM('pending', 'processed', 'completed', 'rejected') DEFAULT 'pending',
    processed_by INT NULL,
    processed_at TIMESTAMP NULL,
    notes TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (child_id) REFERENCES children(id) ON DELETE SET NULL,
    FOREIGN KEY (school_id) REFERENCES schools(id) ON DELETE CASCADE,
    FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE CASCADE,
    FOREIGN KEY (processed_by) REFERENCES users(id) ON DELETE SET NULL
);

-- 6. Table indicators (24 indikator KLA)
CREATE TABLE indicators (
    id INT PRIMARY KEY AUTO_INCREMENT,
    klaster INT NOT NULL,
    code VARCHAR(20) UNIQUE,
    name VARCHAR(200) NOT NULL,
    target DECIMAL(5,2) NOT NULL,
    unit VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- 7. Table indicator_values
CREATE TABLE indicator_values (
    id INT PRIMARY KEY AUTO_INCREMENT,
    district_id INT NOT NULL,
    indicator_id INT NOT NULL,
    year INT NOT NULL,
    month INT NOT NULL,
    value DECIMAL(10,2) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE CASCADE,
    FOREIGN KEY (indicator_id) REFERENCES indicators(id) ON DELETE CASCADE,
    UNIQUE KEY unique_indicator_month (district_id, indicator_id, year, month)
);

-- 8. Table alerts
CREATE TABLE alerts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    district_id INT NULL,
    type ENUM('danger', 'warning', 'info') NOT NULL,
    title VARCHAR(200) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (district_id) REFERENCES districts(id) ON DELETE CASCADE
);

-- 9. Table audit_logs
CREATE TABLE audit_logs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    user_id INT NULL,
    action VARCHAR(100) NOT NULL,
    model_type VARCHAR(100),
    model_id INT,
    old_values JSON NULL,
    new_values JSON NULL,
    ip_address VARCHAR(45),
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

-- ============ INSERT DATA AWAL ============

-- Insert 21 Kecamatan di Medan
INSERT INTO districts (name, code, score, status, total_schools) VALUES
('Medan Belawan', 'MED-BLW', 42, 'danger', 15),
('Medan Labuhan', 'MED-LBH', 45, 'danger', 18),
('Medan Marelan', 'MED-MRL', 48, 'danger', 20),
('Medan Tuntungan', 'MED-TNT', 58, 'warning', 25),
('Medan Johor', 'MED-JHR', 55, 'warning', 28),
('Medan Amplas', 'MED-AMP', 62, 'warning', 22),
('Medan Area', 'MED-ARE', 65, 'warning', 30),
('Medan Barat', 'MED-BRT', 72, 'success', 35),
('Medan Baru', 'MED-BRU', 75, 'success', 32),
('Medan Deli', 'MED-DEL', 60, 'warning', 24),
('Medan Denai', 'MED-DEN', 59, 'warning', 26),
('Medan Helvetia', 'MED-HLV', 71, 'success', 40),
('Medan Kota', 'MED-KTA', 78, 'success', 28),
('Medan Maimun', 'MED-MMN', 63, 'warning', 20),
('Medan Polonia', 'MED-POL', 74, 'success', 22),
('Medan Perjuangan', 'MED-PJG', 61, 'warning', 24),
('Medan Petisah', 'MED-PTS', 73, 'success', 35),
('Medan Selayang', 'MED-SLY', 64, 'warning', 23),
('Medan Sunggal', 'MED-SGL', 58, 'warning', 30),
('Medan Tembung', 'MED-TBG', 52, 'danger', 21),
('Medan Timur', 'MED-TMR', 66, 'warning', 27);

-- Insert Indicators (15+ indikator KLA)
INSERT INTO indicators (klaster, code, name, target, unit) VALUES
(1, 'KLA-01', 'Akta kelahiran', 100, '%'),
(1, 'KLA-02', 'Kepemilikan KIA', 80, '%'),
(1, 'KLA-03', 'Partisipasi anak dalam forum', 75, '%'),
(2, 'KLA-04', 'Pencegahan perkawinan anak', 90, '%'),
(2, 'KLA-05', 'Pendampingan orang tua', 70, '%'),
(2, 'KLA-06', 'Pengasuhan alternatif', 65, '%'),
(3, 'KLA-07', 'Penurunan stunting', 70, '%'),
(3, 'KLA-08', 'Imunisasi dasar', 95, '%'),
(3, 'KLA-09', 'Akses layanan kesehatan', 80, '%'),
(4, 'KLA-10', 'Angka partisipasi sekolah', 95, '%'),
(4, 'KLA-11', 'Sekolah ramah anak', 70, '%'),
(4, 'KLA-12', 'Ruang bermain aman', 60, '%'),
(5, 'KLA-13', 'Penanganan kasus kekerasan', 70, '%'),
(5, 'KLA-14', 'Anak berhadapan hukum', 75, '%'),
(5, 'KLA-15', 'Anak disabilitas', 65, '%');

-- Insert Admin User (password: admin123 - use bcrypt hash in production)
INSERT INTO users (name, email, password, role, is_active) VALUES
('Admin Dinas PPA Medan', 'admin@medan.go.id', '$2b$10$YourHashedPasswordHere', 'admin', TRUE);

-- Insert sample schools
INSERT INTO schools (district_id, name, npsn, total_students, kla_score, status, principal_name) VALUES
(1, 'SD Negeri 060925 Medan Belawan', '10234567', 350, 55, 'danger', 'Budi Santoso, S.Pd'),
(1, 'SMP Negeri 21 Medan Belawan', '10234568', 420, 65, 'warning', 'Siti Aminah, M.Pd'),
(3, 'SD Negeri 064975 Medan Marelan', '10234569', 280, 45, 'danger', 'Ahmad Rizal, S.Pd'),
(8, 'SD Negeri 060823 Medan Barat', '10234570', 500, 78, 'success', 'Dewi Kartika, M.Pd');

-- Insert sample alerts
INSERT INTO alerts (district_id, type, title, message) VALUES
(1, 'danger', 'Peningkatan Kasus Bullying', 'Kasus bullying di Medan Belawan meningkat 45% dalam 1 minggu terakhir'),
(3, 'danger', 'Darurat Kekerasan Anak', 'Laporan kekerasan fisik di Medan Marelan mencapai 5 kasus dalam 3 hari'),
(NULL, 'warning', 'Peringatan Stunting', 'Angka stunting di Kota Medan masih di atas target nasional');