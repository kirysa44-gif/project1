USE fithome_db;

CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    age TINYINT,
    height INT,
    weight DECIMAL(5,2),
    gender ENUM('Чоловік', 'Жінка'),
    goal VARCHAR(50),
    level VARCHAR(50) DEFAULT 'Новачок',
    points INT DEFAULT 0,
    streak INT DEFAULT 0
);

CREATE TABLE IF NOT EXISTS training_plan (
                                             id INT AUTO_INCREMENT PRIMARY KEY,
                                             user_id INT,
                                             week TINYINT,
                                             day_of_week ENUM('Понеділок','Вівторок','Середа','Четвер','П\'ятниця','Субота','Неділя'),
  exercise_name VARCHAR(100),
  sets TINYINT,
  reps TINYINT,
  is_completed BOOLEAN DEFAULT FALSE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);