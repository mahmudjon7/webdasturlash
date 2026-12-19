-- =====================================================================
-- ISH TOP — MySQL sxemasi
-- Ishga tushirish:  mysql -u root -p < database/schema.sql
-- So'ng:            mysql -u root -p ishtop < database/seed.sql
-- =====================================================================

CREATE DATABASE IF NOT EXISTS ishtop
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ishtop;

-- Kompaniyalar (vakansiya qaysi kompaniyaga tegishli ekanini bildiradi)
CREATE TABLE IF NOT EXISTS companies (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug       VARCHAR(40)  NOT NULL UNIQUE,
  name       VARCHAR(120) NOT NULL,
  short      VARCHAR(4)   NOT NULL,
  color      CHAR(7)      NOT NULL DEFAULT '#2f6bff',
  sector     VARCHAR(120) NOT NULL,
  city       VARCHAR(60)  NOT NULL,
  verified   TINYINT(1)   NOT NULL DEFAULT 0,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Vakansiyalar
CREATE TABLE IF NOT EXISTS vacancies (
  id          INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  company_id  INT UNSIGNED NOT NULL,
  title       VARCHAR(150) NOT NULL,
  category    VARCHAR(20)  NOT NULL,              -- it, dizayn, marketing, moliya, boshqaruv, sotuv
  location    VARCHAR(60)  NOT NULL,
  type        VARCHAR(40)  NOT NULL,              -- To'liq stavka, Gibrid, ...
  salary      VARCHAR(40)  NOT NULL,              -- masalan: 15–22 mln
  level       VARCHAR(60)  NOT NULL,              -- masalan: 3+ yil
  description TEXT         NOT NULL,
  skills      VARCHAR(255) NOT NULL DEFAULT '',   -- vergul bilan: React, TypeScript
  keywords    VARCHAR(255) NOT NULL DEFAULT '',   -- qidiruv uchun qo'shimcha so'zlar
  variant     ENUM('std','wide','accent') NOT NULL DEFAULT 'std',
  is_hot      TINYINT(1)   NOT NULL DEFAULT 0,
  is_active   TINYINT(1)   NOT NULL DEFAULT 1,
  created_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at  TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_vacancy_company FOREIGN KEY (company_id) REFERENCES companies(id)
    ON UPDATE CASCADE ON DELETE RESTRICT,
  INDEX idx_vacancy_active (is_active, created_at)
) ENGINE=InnoDB;

-- Arizalar (nomzod vakansiyaga yuborgan ariza)
CREATE TABLE IF NOT EXISTS applications (
  id           INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  vacancy_id   INT UNSIGNED NOT NULL,
  full_name    VARCHAR(120) NOT NULL,
  phone        VARCHAR(20)  NOT NULL,
  email        VARCHAR(160) NOT NULL,
  cover_letter TEXT         NULL,
  status       ENUM('yangi','korib_chiqilmoqda','suhbat','qabul','rad') NOT NULL DEFAULT 'yangi',
  admin_note   VARCHAR(500) NULL,
  created_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at   TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_application_vacancy FOREIGN KEY (vacancy_id) REFERENCES vacancies(id)
    ON UPDATE CASCADE ON DELETE CASCADE,
  UNIQUE KEY uq_application_once (vacancy_id, phone),  -- bir nomzod bitta vakansiyaga bir marta
  INDEX idx_application_status (status)
) ENGINE=InnoDB;

-- Yangiliklarga obuna bo'lganlar
CREATE TABLE IF NOT EXISTS subscribers (
  id         INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  email      VARCHAR(160) NOT NULL UNIQUE,
  created_at TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Admin panelga kiruvchilar
CREATE TABLE IF NOT EXISTS admins (
  id            INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  username      VARCHAR(40)  NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  created_at    TIMESTAMP    NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;
