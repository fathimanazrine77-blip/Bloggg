// In-memory database
let blogs = [
  {
    _id: 1,
    title: "Travel",
    content: "Travel the world!!!!",
    img_url: "https://images.unsplash.com/photo-1506929562872-bb421503ef21"
  },
  {
    _id: 2,
    title: "Art",
    content: "Art!!!!!!!!!!!",
    img_url: "https://images.unsplash.com/photo-1541961017774-22349e4a1262"
  },
  {
    _id: 3,
    title: "Food",
    content: "Food is Art!!!!!",
    img_url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187"
  }
];

module.exports = {
  // GET all blogs
  find: () => {
    console.log("📦 Model.find() - Returning", blogs.length, "blogs");
    return Promise.resolve(blogs);
  },
  
  // ADD new blog
  save: (data) => {
    console.log("💾 Model.save() - Saving:", data.title);
    const newId = blogs.length > 0 ? Math.max(...blogs.map(b => b._id)) + 1 : 1;
    const newBlog = { 
      ...data, 
      _id: newId 
    };
    blogs.push(newBlog);
    return Promise.resolve(newBlog);
  },
  
  // DELETE blog
  findByIdAndDelete: (id) => {
    console.log("🗑️ Model.findByIdAndDelete() - Deleting id:", id);
    const initialLength = blogs.length;
    blogs = blogs.filter(blog => blog._id != id);
    if (blogs.length < initialLength) {
      console.log("✅ Successfully deleted blog id:", id);
    }
    return Promise.resolve();
  },
  
  // UPDATE blog
  findByIdAndUpdate: (id, data, options) => {
    console.log("✏️ Model.findByIdAndUpdate() - Updating id:", id, "with:", data);
    const index = blogs.findIndex(b => b._id == id);
    if (index !== -1) {
      // Keep original _id, update other fields
      blogs[index] = { ...blogs[index], ...data, _id: blogs[index]._id };
      
      if (options && options.new) {
        return Promise.resolve(blogs[index]);
      }
      return Promise.resolve();
    }
    return Promise.resolve(null);
  }
};