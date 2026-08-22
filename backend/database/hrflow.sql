-- ============================================================
-- HRFlow database
-- Matches the data shapes already used in assets/js/script.js
--
-- This file does NOT create the "hrflow" database itself -- create
-- it first from the phpMyAdmin UI (see README.md, step 1), click
-- into it so it's the selected database, THEN import this file.
-- That order avoids the "#1046 No database selected" error some
-- versions of phpMyAdmin give when a SQL file itself contains
-- CREATE DATABASE / USE statements.
-- ============================================================

-- ------------------------------------------------------------
-- employees
-- ------------------------------------------------------------
CREATE TABLE employees (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    phone VARCHAR(20),
    department VARCHAR(100),
    position VARCHAR(100),
    salary DECIMAL(10,2) DEFAULT 0,
    join_date DATE,
    status VARCHAR(20) DEFAULT 'active'
);

INSERT INTO employees (id, name, email, phone, department, position, salary, join_date, status) VALUES
(1, 'John Carter', 'admin@hrflow.com', '0100000001', 'Management', 'System Admin', 3000, '2022-01-05', 'active'),
(2, 'Emma Watson', 'employee@hrflow.com', '0100000002', 'Human Resources', 'HR Specialist', 1800, '2023-02-10', 'active'),
(3, 'Michael Lee', 'michael.lee@hrflow.com', '0111111113', 'IT', 'Frontend Developer', 2000, '2023-05-01', 'active'),
(4, 'Sarah Johnson', 'sarah.johnson@hrflow.com', '0111111114', 'Marketing', 'Marketing Specialist', 1600, '2023-07-19', 'active'),
(5, 'David Miller', 'david.miller@hrflow.com', '0111111115', 'Sales', 'Sales Executive', 1500, '2022-11-02', 'on_leave'),
(6, 'Laura Davis', 'laura.davis@hrflow.com', '0111111116', 'Finance', 'Accountant', 1700, '2024-01-15', 'active'),
(7, 'Chris Brown', 'chris.brown@hrflow.com', '0111111117', 'IT', 'Backend Developer', 2200, '2021-09-01', 'active'),
(8, 'Anna White', 'anna.white@hrflow.com', '0111111118', 'Customer Support', 'Support Agent', 1300, '2024-03-11', 'inactive');

-- ------------------------------------------------------------
-- departments
-- ------------------------------------------------------------
CREATE TABLE departments (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    manager VARCHAR(100),
    budget DECIMAL(10,2) DEFAULT 0,
    description TEXT
);

INSERT INTO departments (id, name, manager, budget, description) VALUES
(1, 'Management', 'John Carter', 50000, 'Overall company strategy.'),
(2, 'Human Resources', 'Emma Watson', 18000, 'Manages staff and hiring.'),
(3, 'IT', 'Chris Brown', 42000, 'Builds and maintains our systems.'),
(4, 'Marketing', 'Sarah Johnson', 26000, 'Campaigns and branding.'),
(5, 'Sales', 'David Miller', 31000, 'Sales targets and clients.'),
(6, 'Finance', 'Laura Davis', 15000, 'Accounts and budgets.'),
(7, 'Customer Support', 'Anna White', 9500, 'Helps customers with issues.');

-- ------------------------------------------------------------
-- attendance
-- ------------------------------------------------------------
CREATE TABLE attendance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    employee_name VARCHAR(100),
    date DATE,
    check_in VARCHAR(10),
    check_out VARCHAR(10),
    status VARCHAR(20),
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

INSERT INTO attendance (id, employee_id, employee_name, date, check_in, check_out, status) VALUES
(1, 2, 'Emma Watson', '2026-08-10', '09:02', '17:05', 'present'),
(2, 3, 'Michael Lee', '2026-08-10', '09:20', '17:00', 'late'),
(3, 4, 'Sarah Johnson', '2026-08-10', '-', '-', 'absent'),
(4, 7, 'Chris Brown', '2026-08-10', '08:55', '17:10', 'present'),
(5, 6, 'Laura Davis', '2026-08-11', '09:00', '17:00', 'present'),
(6, 2, 'Emma Watson', '2026-08-11', '09:12', '17:00', 'late'),
(7, 3, 'Michael Lee', '2026-08-11', '08:58', '17:02', 'present');

-- ------------------------------------------------------------
-- leaves
-- note: "from" and "to" are reserved words in SQL, so the columns
-- are called from_date/to_date here. The PHP files rename them
-- back to "from"/"to" in the JSON they send to the frontend, so
-- script.js doesn't need to change at all.
-- ------------------------------------------------------------
CREATE TABLE leaves (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    employee_name VARCHAR(100),
    type VARCHAR(50),
    from_date DATE,
    to_date DATE,
    days INT,
    status VARCHAR(20) DEFAULT 'pending',
    reason TEXT,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

INSERT INTO leaves (id, employee_id, employee_name, type, from_date, to_date, days, status, reason) VALUES
(1, 5, 'David Miller', 'Annual', '2026-08-09', '2026-08-14', 5, 'approved', 'Family trip.'),
(2, 2, 'Emma Watson', 'Casual', '2026-08-20', '2026-08-20', 1, 'pending', 'Personal matter.'),
(3, 4, 'Sarah Johnson', 'Sick', '2026-08-10', '2026-08-11', 2, 'approved', 'Not feeling well.'),
(4, 7, 'Chris Brown', 'Annual', '2026-09-01', '2026-09-05', 5, 'pending', 'Travel.'),
(5, 3, 'Michael Lee', 'Casual', '2026-07-20', '2026-07-20', 1, 'rejected', 'Personal reason.');

-- ------------------------------------------------------------
-- payroll
-- ------------------------------------------------------------
CREATE TABLE payroll (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    employee_name VARCHAR(100),
    month VARCHAR(20),
    basic_salary DECIMAL(10,2) DEFAULT 0,
    bonus DECIMAL(10,2) DEFAULT 0,
    deductions DECIMAL(10,2) DEFAULT 0,
    net_salary DECIMAL(10,2) DEFAULT 0,
    status VARCHAR(20) DEFAULT 'pending',
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

INSERT INTO payroll (id, employee_id, employee_name, month, basic_salary, bonus, deductions, net_salary, status) VALUES
(1, 2, 'Emma Watson', '2026-07', 1800, 100, 30, 1870, 'paid'),
(2, 3, 'Michael Lee', '2026-07', 2000, 50, 20, 2030, 'paid'),
(3, 4, 'Sarah Johnson', '2026-07', 1600, 0, 15, 1585, 'paid'),
(4, 7, 'Chris Brown', '2026-08', 2200, 150, 25, 2325, 'pending'),
(5, 2, 'Emma Watson', '2026-08', 1800, 80, 30, 1850, 'pending'),
(6, 6, 'Laura Davis', '2026-08', 1700, 40, 10, 1730, 'pending');

-- ------------------------------------------------------------
-- performance
-- ------------------------------------------------------------
CREATE TABLE performance (
    id INT AUTO_INCREMENT PRIMARY KEY,
    employee_id INT,
    employee_name VARCHAR(100),
    period VARCHAR(50),
    score INT DEFAULT 0,
    reviewer VARCHAR(100),
    comments TEXT,
    status VARCHAR(20) DEFAULT 'scheduled',
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE CASCADE
);

INSERT INTO performance (id, employee_id, employee_name, period, score, reviewer, comments, status) VALUES
(1, 2, 'Emma Watson', 'Q2 2026', 4, 'John Carter', 'Great work handling hiring files.', 'completed'),
(2, 3, 'Michael Lee', 'Q2 2026', 5, 'Chris Brown', 'Delivered tasks ahead of schedule.', 'completed'),
(3, 4, 'Sarah Johnson', 'Q2 2026', 3, 'John Carter', 'Needs to improve team communication.', 'completed'),
(4, 7, 'Chris Brown', 'Q3 2026', 0, 'John Carter', '', 'scheduled');

-- ------------------------------------------------------------
-- jobs (job postings / recruitment)
-- ------------------------------------------------------------
CREATE TABLE jobs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150),
    department VARCHAR(100),
    type VARCHAR(50),
    location VARCHAR(100),
    status VARCHAR(20) DEFAULT 'open',
    applicants INT DEFAULT 0,
    posted_date DATE
);

INSERT INTO jobs (id, title, department, type, location, status, applicants, posted_date) VALUES
(1, 'Backend Developer (Node.js)', 'IT', 'Full-time', 'Cairo', 'open', 12, '2026-07-15'),
(2, 'Content Marketing Specialist', 'Marketing', 'Full-time', 'Remote', 'open', 7, '2026-08-01'),
(3, 'Sales Representative', 'Sales', 'Part-time', 'Alexandria', 'closed', 21, '2026-06-10'),
(4, 'Senior Accountant', 'Finance', 'Full-time', 'Cairo', 'open', 5, '2026-08-05');

-- ------------------------------------------------------------
-- users (login accounts)
-- passwords are stored hashed with PHP's password_hash() -- NOT
-- plain text like the old localStorage version. The two hashes
-- below both come from password_hash(), one for "Admin123" and
-- one for "Employee123" -- see the demo accounts note in the
-- README that ships with the PHP files.
-- ------------------------------------------------------------
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) DEFAULT 'employee',
    job_title VARCHAR(100),
    department VARCHAR(100),
    phone VARCHAR(20),
    avatar_color VARCHAR(20) DEFAULT '#16a34a',
    employee_id INT,
    FOREIGN KEY (employee_id) REFERENCES employees(id) ON DELETE SET NULL
);

INSERT INTO users (id, name, email, password, role, job_title, department, phone, avatar_color, employee_id) VALUES
(1, 'John Carter', 'admin@hrflow.com', '$2y$12$px/a4lMFbZrhBnjyDasD2eBuR/GSEv6XdfDGF1MJ7sf9Qz1QCYlQ.', 'admin', 'System Admin', 'Management', '0100000001', '#16a34a', 1),
(2, 'Emma Watson', 'employee@hrflow.com', '$2y$12$JC0RmeIM5Y/ohmqHiGlVv.XHuUYKXVnkNEVElPvfOa8Arrw3oiW3q', 'employee', 'HR Specialist', 'Human Resources', '0100000002', '#f59e0b', 2);
