CREATE DATABASE IF NOT EXISTS `cantt_icon`
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE `cantt_icon`;

CREATE TABLE IF NOT EXISTS `admin_users` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(120) NOT NULL DEFAULT 'Administrator',
  `email` VARCHAR(190) NOT NULL,
  `password_hash` VARCHAR(255) NOT NULL,
  `role` VARCHAR(50) NOT NULL DEFAULT 'admin',
  `is_active` TINYINT(1) NOT NULL DEFAULT 1,
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `uq_admin_users_email` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `enquiries` (
  `id` BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(160) NOT NULL,
  `phone` VARCHAR(60) NOT NULL,
  `email` VARCHAR(190) NOT NULL,
  `interest` VARCHAR(80) NOT NULL DEFAULT 'Commercial Shop',
  `budget` VARCHAR(80) NOT NULL DEFAULT '',
  `preferred_date` VARCHAR(40) NOT NULL DEFAULT '',
  `preferred_time` VARCHAR(60) NOT NULL DEFAULT '',
  `status` VARCHAR(40) NOT NULL DEFAULT 'New',
  `message` TEXT NULL,
  `source` VARCHAR(60) NOT NULL DEFAULT 'Website',
  `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  KEY `idx_enquiries_status` (`status`),
  KEY `idx_enquiries_created_at` (`created_at`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
