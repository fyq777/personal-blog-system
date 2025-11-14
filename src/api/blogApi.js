import { supabase } from '../lib/supabase'

// RESTful API 接口实现
export const blogApi = {
  // 获取文章列表
  getPosts: async (pageNum = 1, pageSize = 10) => {
    const from = (pageNum - 1) * pageSize
    const to = from + pageSize - 1
    
    const { data, error, count } = await supabase
      .from('posts')
      .select(`
        *,
        users (username),
        categories (name)
      `, { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(from, to)

    if (error) throw error

    return {
      success: true,
      code: 200,
      message: 'success',
      data: {
        list: data || [],
        pagination: {
          total: count || 0,
          pageNum: pageNum,
          pageSize: pageSize,
          pages: Math.ceil((count || 0) / pageSize)
        }
      },
      timestamp: Date.now()
    }
  },

  // 获取单个文章
  getPost: async (id) => {
    const { data, error } = await supabase
      .from('posts')
      .select(`
        *,
        users (username, email),
        categories (name, description)
      `)
      .eq('id', id)
      .single()

    if (error) throw error

    return {
      success: true,
      code: 200,
      message: 'success',
      data: data,
      timestamp: Date.now()
    }
  },

  // 创建文章
  createPost: async (postData) => {
    const { data, error } = await supabase
      .from('posts')
      .insert([postData])
      .select()

    if (error) throw error

    return {
      success: true,
      code: 200,
      message: '文章创建成功',
      data: data[0],
      timestamp: Date.now()
    }
  },

  // 更新文章
  updatePost: async (id, postData) => {
    const { data, error } = await supabase
      .from('posts')
      .update({
        ...postData,
        updated_at: new Date().toISOString()
      })
      .eq('id', id)
      .select()

    if (error) throw error

    return {
      success: true,
      code: 200,
      message: '文章更新成功',
      data: data[0],
      timestamp: Date.now()
    }
  },

  // 删除文章
  deletePost: async (id) => {
    const { error } = await supabase
      .from('posts')
      .delete()
      .eq('id', id)

    if (error) throw error

    return {
      success: true,
      code: 200,
      message: '文章删除成功',
      data: null,
      timestamp: Date.now()
    }
  },

  // 获取分类列表
  getCategories: async () => {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name')

    if (error) throw error

    return {
      success: true,
      code: 200,
      message: 'success',
      data: data || [],
      timestamp: Date.now()
    }
  }
}