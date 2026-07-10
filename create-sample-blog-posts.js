const mongoose = require('mongoose')

async function createSampleBlogPosts() {
  try {
    const MONGODB_URI = 'mongodb+srv://admin:admin123@cluster0.vk9qbac.mongodb.net/portfolio?retryWrites=true&w=majority'
    
    await mongoose.connect(MONGODB_URI)
    console.log('✅ Connected to MongoDB')

    const BlogPostSchema = new mongoose.Schema({
      title: String,
      slug: String,
      content: String,
      excerpt: String,
      coverImage: String,
      category: String,
      tags: [String],
      author: String,
      published: Boolean,
      views: Number
    }, { timestamps: true })

    const BlogPost = mongoose.models.BlogPost || mongoose.model('BlogPost', BlogPostSchema)

    // Sample blog posts
    const samplePosts = [
      {
        title: 'Getting Started with Next.js 15',
        slug: 'getting-started-with-nextjs-15',
        excerpt: 'Learn how to build modern web applications with Next.js 15, the latest version of the popular React framework.',
        content: `
          <h2>Introduction to Next.js 15</h2>
          <p>Next.js 15 brings exciting new features and improvements that make building web applications even better. In this post, we'll explore the key features and how to get started.</p>
          
          <h2>Key Features</h2>
          <ul>
            <li><strong>Server Components</strong> - Improved performance with React Server Components</li>
            <li><strong>App Router</strong> - New routing system for better organization</li>
            <li><strong>Turbopack</strong> - Faster development builds</li>
            <li><strong>Improved TypeScript Support</strong> - Better type safety and IntelliSense</li>
          </ul>
          
          <h2>Getting Started</h2>
          <p>To create a new Next.js 15 project, run:</p>
          <pre><code>npx create-next-app@latest my-app</code></pre>
          
          <h2>Conclusion</h2>
          <p>Next.js 15 is a powerful framework that makes building modern web applications a breeze. Start exploring today!</p>
        `,
        coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=400&fit=crop',
        category: 'Web Development',
        tags: ['nextjs', 'react', 'javascript', 'web development'],
        author: 'Dereje Ayele',
        published: true,
        views: 0
      },
      {
        title: 'Understanding TypeScript Generics',
        slug: 'understanding-typescript-generics',
        excerpt: 'Dive deep into TypeScript generics and learn how to write reusable, type-safe code that scales.',
        content: `
          <h2>What are Generics?</h2>
          <p>Generics allow you to write flexible, reusable code while maintaining type safety. They are one of the most powerful features in TypeScript.</p>
          
          <h2>Basic Generic Function</h2>
          <pre><code>function identity&lt;T&gt;(arg: T): T {
  return arg;
}</code></pre>
          
          <h2>Generic Interfaces</h2>
          <p>You can also use generics with interfaces:</p>
          <pre><code>interface Box&lt;T&gt; {
  value: T;
}</code></pre>
          
          <h2>Real-World Example</h2>
          <pre><code>class DataStore&lt;T&gt; {
  private data: T[] = [];
  
  add(item: T): void {
    this.data.push(item);
  }
  
  get(index: number): T {
    return this.data[index];
  }
}</code></pre>
          
          <h2>Conclusion</h2>
          <p>Generics are essential for building scalable TypeScript applications. Practice using them in your projects!</p>
        `,
        coverImage: 'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&h=400&fit=crop',
        category: 'Programming',
        tags: ['typescript', 'programming', 'generics', 'tutorial'],
        author: 'Dereje Ayele',
        published: true,
        views: 0
      },
      {
        title: 'Building RESTful APIs with Node.js',
        slug: 'building-restful-apis-nodejs',
        excerpt: 'A comprehensive guide to creating robust and scalable RESTful APIs using Node.js and Express.',
        content: `
          <h2>Introduction</h2>
          <p>RESTful APIs are the backbone of modern web applications. Let's learn how to build them with Node.js.</p>
          
          <h2>Setting Up Express</h2>
          <pre><code>npm install express
npm install --save-dev @types/express</code></pre>
          
          <h2>Creating Your First Endpoint</h2>
          <pre><code>import express from 'express';
const app = express();

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.listen(3000);</code></pre>
          
          <h2>Best Practices</h2>
          <ul>
            <li>Use proper HTTP status codes</li>
            <li>Implement error handling middleware</li>
            <li>Validate request data</li>
            <li>Use environment variables for configuration</li>
            <li>Implement rate limiting and authentication</li>
          </ul>
          
          <h2>Conclusion</h2>
          <p>Building RESTful APIs with Node.js is straightforward and powerful. Follow these best practices to create production-ready APIs.</p>
        `,
        coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&h=400&fit=crop',
        category: 'Software Engineering',
        tags: ['nodejs', 'express', 'api', 'backend'],
        author: 'Dereje Ayele',
        published: true,
        views: 0
      },
      {
        title: '10 Tips for Clean Code',
        slug: '10-tips-clean-code',
        excerpt: 'Master the art of writing clean, maintainable code with these practical tips and best practices.',
        content: `
          <h2>Why Clean Code Matters</h2>
          <p>Clean code is easier to read, maintain, and debug. It's an investment in the future of your project.</p>
          
          <h2>10 Essential Tips</h2>
          <ol>
            <li><strong>Use Meaningful Names</strong> - Variables and functions should clearly describe their purpose</li>
            <li><strong>Keep Functions Small</strong> - Each function should do one thing well</li>
            <li><strong>Avoid Deep Nesting</strong> - Use early returns to reduce complexity</li>
            <li><strong>Write Comments Wisely</strong> - Code should be self-documenting when possible</li>
            <li><strong>Don't Repeat Yourself (DRY)</strong> - Extract common logic into reusable functions</li>
            <li><strong>Handle Errors Properly</strong> - Don't ignore exceptions or edge cases</li>
            <li><strong>Use Consistent Formatting</strong> - Follow a style guide consistently</li>
            <li><strong>Write Tests</strong> - Tests ensure your code works as expected</li>
            <li><strong>Refactor Regularly</strong> - Improve code quality incrementally</li>
            <li><strong>Keep It Simple</strong> - Avoid over-engineering solutions</li>
          </ol>
          
          <h2>Example: Before and After</h2>
          <p><strong>Before:</strong></p>
          <pre><code>function calc(a, b, op) {
  if (op === '+') return a + b;
  else if (op === '-') return a - b;
  else if (op === '*') return a * b;
  else return a / b;
}</code></pre>
          
          <p><strong>After:</strong></p>
          <pre><code>function add(a, b) { return a + b; }
function subtract(a, b) { return a - b; }
function multiply(a, b) { return a * b; }
function divide(a, b) { return a / b; }</code></pre>
          
          <h2>Conclusion</h2>
          <p>Clean code is a skill that develops over time. Practice these principles daily!</p>
        `,
        coverImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop',
        category: 'Programming',
        tags: ['clean code', 'best practices', 'programming', 'software engineering'],
        author: 'Dereje Ayele',
        published: true,
        views: 0
      }
    ]

    // Clear existing blog posts
    await BlogPost.deleteMany({})
    console.log('🗑️  Cleared existing blog posts')

    // Insert sample posts
    const result = await BlogPost.insertMany(samplePosts)
    console.log(`✅ Created ${result.length} sample blog posts`)

    console.log('\n📝 Sample Blog Posts:')
    result.forEach((post, index) => {
      console.log(`${index + 1}. ${post.title}`)
      console.log(`   Slug: ${post.slug}`)
      console.log(`   Category: ${post.category}`)
      console.log(`   Published: ${post.published}`)
      console.log('')
    })

    await mongoose.disconnect()
    console.log('✅ Disconnected from MongoDB')
    console.log('\n🎉 Sample blog posts created successfully!')
    console.log('Visit http://localhost:3000/blog to see them')
    console.log('Or manage them at http://localhost:3000/admin/dashboard/blog')

  } catch (error) {
    console.error('❌ Error:', error)
    process.exit(1)
  }
}

createSampleBlogPosts()
