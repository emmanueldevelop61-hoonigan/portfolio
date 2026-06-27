-- ============================================
--  Emmanuel Kiprop Portfolio - Database Schema
--  Run this in Laragon's phpMyAdmin or HeidiSQL
-- ============================================

CREATE DATABASE IF NOT EXISTS emmanuel_portfolio;
USE emmanuel_portfolio;

-- Projects table
CREATE TABLE IF NOT EXISTS projects (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(100) NOT NULL,
  description TEXT NOT NULL,
  tech_stack JSON,
  github_url VARCHAR(255),
  live_url VARCHAR(255),
  image_url VARCHAR(255),
  featured BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Skills table
CREATE TABLE IF NOT EXISTS skills (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(80) NOT NULL,
  category ENUM('frontend','backend','database','tools','other') NOT NULL,
  proficiency INT CHECK (proficiency BETWEEN 1 AND 100),
  icon VARCHAR(50)
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  subject VARCHAR(200),
  message TEXT NOT NULL,
  sent_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  is_read BOOLEAN DEFAULT FALSE
);

-- ============================================
--  Seed Data
-- ============================================

INSERT INTO projects (title, description, tech_stack, github_url, featured) VALUES
('E-Commerce Platform', 'Full-stack online store with cart, auth, and payments integration. Built with modern React and Node.js.', '["React","Node.js","MySQL","Express","Stripe"]', 'https://github.com/emmanuekiprop', TRUE),
('Task Manager App', 'Collaborative task management system with real-time updates, role-based access, and deadline tracking.', '["React","Express","MySQL","Socket.io"]', 'https://github.com/emmanuekiprop', TRUE),
('Portfolio API', 'RESTful API powering this portfolio site with dynamic project and message management.', '["Node.js","Express","MySQL"]', 'https://github.com/emmanuekiprop', FALSE);

INSERT INTO skills (name, category, proficiency, icon) VALUES
('React', 'frontend', 90, 'FaReact'),
('JavaScript', 'frontend', 88, 'SiJavascript'),
('HTML & CSS', 'frontend', 95, 'FaHtml5'),
('Node.js', 'backend', 85, 'FaNodeJs'),
('Express.js', 'backend', 83, 'SiExpress'),
('Python', 'backend', 75, 'FaPython'),
('MySQL', 'database', 82, 'SiMysql'),
('Git & GitHub', 'tools', 88, 'FaGithub'),
('VS Code', 'tools', 95, 'VscodeIcons'),
('REST APIs', 'backend', 87, 'SiPostman'),
('Three.js', 'frontend', 70, 'SiThreedotjs'),
('Docker', 'tools', 65, 'FaDocker');
