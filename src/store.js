import { reactive, watch } from 'vue'

export const store = reactive({
  currentUser: null,
  users: JSON.parse(localStorage.getItem('users')) || [
    { id: 1, username: 'admin', name: 'Administrator', email: 'admin@example.com', password: '123456', role: 'admin', isLocked: false, avatar: '' },
    { id: 2, username: 'user1', name: 'Nguyễn Thị A', email: 'usera@example.com', password: '123456', role: 'user', isLocked: false, avatar: '' },
    { id: 3, username: 'user2', name: 'Trần Văn B', email: 'userb@example.com', password: '123456', role: 'user', isLocked: true, avatar: '' }
  ],
  categories: [
    { id: 1, name: 'Công nghệ', description: 'Tin tức và hướng dẫn công nghệ' },
    { id: 2, name: 'Đời sống', description: 'Mẹo vặt gia đình và sức khỏe' },
    { id: 3, name: 'Học tập', description: 'Chia sẻ kiến thức lập trình' }
  ],
  products: JSON.parse(localStorage.getItem('products')) || [
    { id: 1, title: 'Morning Kick', description: 'Một loại cà phê rang đậm đà, hoàn hảo cho một ngày mới đầy năng lượng.', image: 'https://i.pinimg.com/1200x/b2/2b/4c/b22b4c4341dc0514ba5126c917839ba7.jpg', price: 120000, categoryId: 1, likes: [], comments: [] },
    { id: 2, title: 'Velvet Espresso', description: 'Sự pha trộn mượt mà với hương sô-cô-la và caramel, tạo nên một tách espresso hảo hạng.', image: 'https://i.pinimg.com/736x/ab/c8/06/abc80650578ef473de92a69aae13c342.jpg', price: 150000, categoryId: 4, likes: [], comments: [] },
    { id: 3, title: 'House Blend', description: 'Cà phê rang vừa đặc trưng của chúng tôi, mang đến hương vị cân bằng hoàn hảo.', image: 'https://i.pinimg.com/736x/9f/f8/d4/9ff8d46793a445dbf8781756aed736f4.jpg', price: 110000, categoryId: 2, likes: [], comments: [] },
    { id: 4, title: 'Mountain Peak', description: 'Cà phê nguyên bản thanh khiết từ vùng cao nguyên, mang lại hậu vị tươi mát.', image: 'https://i.pinimg.com/736x/8a/3e/ef/8a3eeffd8e8311e24c4f2bae68d57434.jpg', price: 180000, categoryId: 6, likes: [], comments: [] },
    { id: 5, title: 'Caramel Craze', description: 'Một tách cà phê ngọt ngào và béo ngậy với hương vị caramel bơ đậm đà.', image: 'https://i.pinimg.com/736x/1f/92/5e/1f925e6b3751d194cc96e00af710f0bc.jpg', price: 160000, categoryId: 7, likes: [], comments: [] },
    { id: 6, title: 'Dark Knight Roast', description: 'Cà phê mang hương vị khói mạnh mẽ, độ chua thấp và hậu vị kéo dài.', image: 'https://i.pinimg.com/736x/44/0c/90/440c90f0128e86448c665aba221eeadf.jpg', price: 140000, categoryId: 1, likes: [], comments: [] },
    { id: 7, title: 'Sunset Decaf', description: 'Giữ nguyên hương vị đậm đà của cà phê rang cổ điển nhưng không có caffeine, hoàn hảo cho buổi tối thư giãn.', image: 'https://i.pinimg.com/1200x/df/da/10/dfda10570d58c4d39a850516327ceb38.jpg', price: 130000, categoryId: 5, likes: [], comments: [] },
    { id: 8, title: 'Golden Hazelnut', description: 'Cà phê ấm áp mang hương vị hạt phỉ nướng thơm lừng không thể chối từ.', image: 'https://i.pinimg.com/736x/65/d9/1e/65d91ec708702137fedc9ab7b0ce1f0c.jpg', price: 170000, categoryId: 7, likes: [], comments: [] }
  ],
  posts: JSON.parse(localStorage.getItem('posts')) || [
    {
      id: 1,
      title: "REST API là gì?",
      excerpt: "Khái quát về REST API và cách thiết kế endpoint cơ bản.",
      content: "Nội dung chi tiết của REST API là gì... Đây là một bài viết dài giải thích về REST, các method GET, POST, PUT, DELETE, và cách sử dụng JSON.",
      categoryId: 1,
      image: "https://picsum.photos/400/250?random=1",
      authorId: 2,
      authorName: "Nguyễn Thị A",
      likes: [2, 3], // user IDs who liked
      comments: [
        { id: 1, userId: 3, userName: "Trần Văn B", content: "Giải thích dễ hiểu.", replies: [] },
        { id: 2, userId: 1, userName: "Administrator", content: "Mong có ví dụ bằng Java.", replies: [
            { id: 1, userId: 2, userName: "Nguyễn Thị A", content: "Mình sẽ viết thêm ở bài sau nhé." }
        ] }
      ]
    },
    {
      id: 2,
      title: "Bảo mật Web cơ bản",
      excerpt: "Tổng quan các lỗ hổng phổ biến và cách phòng tránh.",
      content: "XSS, CSRF, SQL Injection là các lỗ hổng thường gặp nhất trong các ứng dụng web. Chúng ta cần sanitize input...",
      categoryId: 1,
      image: "https://picsum.photos/400/250?random=2",
      authorId: 3,
      authorName: "Trần Văn B",
      likes: [1],
      comments: [
        { id: 3, userId: 1, userName: "Administrator", content: "Bảo mật rất quan trọng.", replies: [] }
      ]
    },
    {
      id: 3,
      title: "Hướng dẫn học Vue 3 hiệu quả",
      excerpt: "Lộ trình học Vue 3 từ cơ bản đến nâng cao.",
      content: "Vue 3 sử dụng Composition API giúp code gọn gàng và dễ tái sử dụng hơn...",
      categoryId: 3,
      image: "https://picsum.photos/400/250?random=3",
      authorId: 1,
      authorName: "Administrator",
      likes: [2, 3],
      comments: []
    }
  ],

  // Auth actions
  login(email, password) {
    const found = this.users.find(u => u.email === email && u.password === password)
    if (!found) return { success: false, message: 'Email hoặc mật khẩu không đúng.' }
    if (found.isLocked) return { success: false, message: 'Tài khoản đã bị khóa. Vui lòng liên hệ admin.' }
    this.currentUser = found
    localStorage.setItem('currentUserId', found.id)
    return { success: true }
  },

  logout() {
    this.currentUser = null
    localStorage.removeItem('currentUserId')
  },

  register(name, email, password) {
    const exists = this.users.find(u => u.email === email)
    if (exists) return { success: false, message: 'Email này đã được sử dụng.' }
    const newId = this.users.length > 0 ? Math.max(...this.users.map(u => u.id)) + 1 : 1
    const username = email.split('@')[0]
    const newUser = { id: newId, username, name, email, password, role: 'user', isLocked: false, avatar: '' }
    this.users.push(newUser)
    this.currentUser = newUser
    localStorage.setItem('currentUserId', newUser.id)
    return { success: true }
  },

  restoreSession() {
    const savedId = localStorage.getItem('currentUserId')
    if (savedId) {
      const found = this.users.find(u => u.id === parseInt(savedId))
      if (found && !found.isLocked) {
        this.currentUser = found
      } else {
        localStorage.removeItem('currentUserId')
      }
    }
  },

  updateProfile(id, data) {
    const userIndex = this.users.findIndex(u => u.id === id)
    if (userIndex !== -1) {
      this.users[userIndex] = { ...this.users[userIndex], ...data }
      if (this.currentUser && this.currentUser.id === id) {
        this.currentUser = this.users[userIndex]
      }
      return { success: true }
    }
    return { success: false, message: 'Người dùng không tồn tại.' }
  },

  deletePost(id) {
    const index = this.posts.findIndex(p => p.id === id)
    if (index !== -1) {
      this.posts.splice(index, 1)
      return { success: true }
    }
    return { success: false, message: 'Bài viết không tồn tại.' }
  },


})

watch(() => store.users, (newUsers) => {
  localStorage.setItem('users', JSON.stringify(newUsers))
}, { deep: true })

watch(() => store.posts, (newPosts) => {
  localStorage.setItem('posts', JSON.stringify(newPosts))
}, { deep: true })

watch(() => store.products, (newProducts) => {
  localStorage.setItem('products', JSON.stringify(newProducts))
}, { deep: true })
