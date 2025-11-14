import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabase'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [pageNum, setPageNum] = useState(1)
  const [pageSize] = useState(10)
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetchPosts()
  }, [pageNum])

  const fetchPosts = async () => {
    try {
      setLoading(true)
      
      console.log('开始获取文章数据...')
      
      // 获取文章总数
      const { count, error: countError } = await supabase
        .from('posts')
        .select('*', { count: 'exact', head: true })
      
      if (countError) {
        console.error('获取文章总数失败:', countError)
        throw countError
      }
      
      console.log('文章总数:', count)
      setTotal(count || 0)

      // 获取分页文章（简化查询，不包含关联数据）
      const { data: postsData, error: postsError } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })
        .range((pageNum - 1) * pageSize, pageNum * pageSize - 1)

      if (postsError) {
        console.error('获取文章失败:', postsError)
        throw postsError
      }

      // 获取所有用户信息
      const { data: usersData, error: usersError } = await supabase
        .from('blog_users')
        .select('*')

      if (usersError) {
        console.error('获取用户信息失败:', usersError)
        throw usersError
      }

      // 获取所有分类信息
      const { data: categoriesData, error: categoriesError } = await supabase
        .from('categories')
        .select('*')

      if (categoriesError) {
        console.error('获取分类信息失败:', categoriesError)
        throw categoriesError
      }

      // 手动关联数据
      const postsWithAssociations = postsData.map(post => ({
        ...post,
        blog_users: usersData.find(user => user.id === post.author_id) || {},
        categories: categoriesData.find(category => category.id === post.category_id) || {}
      }))
      
      console.log('获取到的文章数据:', postsWithAssociations)
      setPosts(postsWithAssociations)
      
    } catch (error) {
      console.error('获取文章失败:', error)
      console.error('错误详情:', JSON.stringify(error, null, 2))
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent"></div>
        <span className="ml-4 text-blue-600 font-medium">正在加载文章...</span>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* 页面头部 */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
          个人博客
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          分享技术心得，记录生活点滴
        </p>
      </div>
      
      {/* 文章列表 */}
      <div className="grid gap-8 md:gap-10">
        {posts.map((post, index) => (
          <article 
            key={post.id} 
            className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
          >
            <div className="p-8">
              {/* 文章标题 */}
              <h2 className="text-2xl font-bold mb-3 group">
                <Link 
                  to={`/posts/${post.id}`} 
                  className="text-gray-900 hover:text-blue-600 transition-colors duration-200"
                >
                  {post.title}
                </Link>
              </h2>
              
              {/* 文章元信息 */}
              <div className="flex flex-wrap items-center text-sm text-gray-500 mb-4 gap-4">
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                  </svg>
                  <span>作者: {post.blog_users?.username || '未知作者'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A1 1 0 013.707 9.293L10 15.586l6.293-6.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                  <span>分类: {post.categories?.name || '未分类'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
                  </svg>
                  <span>发布时间: {new Date(post.created_at).toLocaleDateString()}</span>
                </div>
              </div>
              
              {/* 文章摘要 */}
              <p className="text-gray-700 leading-relaxed mb-6 line-clamp-3">
                {post.content.substring(0, 200)}...
              </p>
              
              {/* 阅读全文按钮 */}
              <Link 
                to={`/posts/${post.id}`}
                className="inline-flex items-center px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200 transform hover:scale-105"
              >
                <span>阅读全文</span>
                <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* 分页组件 */}
      <div className="mt-12 flex justify-center items-center space-x-4">
        <button
          onClick={() => setPageNum(pageNum - 1)}
          disabled={pageNum <= 1}
          className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-400 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          上一页
        </button>
        
        <div className="flex items-center space-x-2">
          <span className="text-gray-600 font-medium">
            第 {pageNum} 页
          </span>
          <span className="text-gray-400">/</span>
          <span className="text-gray-600">
            共 {Math.ceil(total / pageSize)} 页
          </span>
        </div>
        
        <button
          onClick={() => setPageNum(pageNum + 1)}
          disabled={pageNum >= Math.ceil(total / pageSize)}
          className="px-6 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 hover:border-gray-400 disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-all duration-200 flex items-center gap-2"
        >
          下一页
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* 空状态 */}
      {posts.length === 0 && !loading && (
        <div className="text-center py-16">
          <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">暂无文章</h3>
          <p className="text-gray-500">还没有发布任何文章，快去写一篇吧！</p>
        </div>
      )}
    </div>
  )
}

export default Home