-- Create database
CREATE DATABASE IF NOT EXISTS campus_crud;
USE campus_crud;

-- Create showtimes table
CREATE TABLE IF NOT EXISTS showtimes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  movie_title VARCHAR(200) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Insert sample records
INSERT INTO showtimes (movie_title) VALUES
('The Last Voyage'),
('Echoes of Silence'),
('Quantum Chase'),
('Laugh Riot'),
('Haunted Hollow'),
('Love Algorithm'),
('Pixel Wars'),
('The Verdict'),
('Melody Lane'),
('Time Loopers');