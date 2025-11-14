-- 个人博客系统数据库初始化脚本
-- 创建于: 2025-11-14

-- 1. 创建categories表（文章分类）
CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. 创建users表（用户表）
CREATE TABLE users (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. 创建posts表（文章表）
CREATE TABLE posts (
  id SERIAL PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  author_id UUID REFERENCES users(id) ON DELETE CASCADE,
  category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 插入示例分类数据
INSERT INTO categories (name, description) VALUES 
('技术文章', '关于编程和技术的文章'),
('生活随笔', '日常生活的感想和记录'),
('学习笔记', '学习过程中的笔记和总结');

-- 插入示例用户数据
INSERT INTO users (username, email) VALUES 
('admin', 'admin@example.com'),
('testuser', 'test@example.com');

-- 插入示例文章数据
INSERT INTO posts (title, content, author_id, category_id) VALUES 
('欢迎来到我的博客', '这是我的第一篇博客文章，欢迎大家的到来！', (SELECT id FROM users WHERE username = 'admin'), 1),
('React开发心得', '分享一些React开发过程中的经验和技巧', (SELECT id FROM users WHERE username = 'admin'), 1),
('今日生活感悟', '记录今天的所见所闻和感想', (SELECT id FROM users WHERE username = 'testuser'), 2);

-- 启用行级安全策略（可选）
ALTER TABLE categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;

-- 创建公开访问策略（如果不需要认证）
CREATE POLICY "允许公开读取分类" ON categories FOR SELECT USING (true);
CREATE POLICY "允许公开读取用户" ON users FOR SELECT USING (true);
CREATE POLICY "允许公开读取文章" ON posts FOR SELECT USING (true);

-- 创建索引以优化查询性能
CREATE INDEX idx_posts_category_id ON posts(category_id);
CREATE INDEX idx_posts_author_id ON posts(author_id);
CREATE INDEX idx_posts_created_at ON posts(created_at);