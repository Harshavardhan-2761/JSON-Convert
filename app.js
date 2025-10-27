// Sample Data
const SAMPLE_JSON = {
  "website": {
    "header": {
      "title": "My Awesome Portfolio",
      "subtitle": "Web Developer & Designer",
      "navigation": ["Home", "About", "Portfolio", "Contact"]
    },
    "hero": {
      "heading": "Welcome to My Digital World",
      "description": "I create beautiful, responsive websites that deliver exceptional user experiences.",
      "cta_button": "View My Work",
      "background_image": "hero-bg.jpg"
    },
    "about": {
      "bio": "Passionate web developer with 5+ years of experience creating modern, user-friendly applications.",
      "skills": ["JavaScript", "React", "Node.js", "Python", "CSS", "HTML"],
      "experience": [
        {
          "company": "Tech Innovations Ltd",
          "role": "Senior Developer",
          "duration": "2021-2025",
          "achievements": ["Led team of 5 developers", "Increased site performance by 40%"]
        },
        {
          "company": "Digital Solutions Inc",
          "role": "Frontend Developer",
          "duration": "2019-2021",
          "achievements": ["Built 15+ responsive websites", "Improved user engagement by 60%"]
        }
      ]
    },
    "portfolio": [
      {
        "project": "E-commerce Platform",
        "description": "Modern shopping experience with React and Node.js",
        "technologies": ["React", "Node.js", "MongoDB", "Stripe"],
        "image": "ecommerce-preview.jpg",
        "live_url": "https://example.com",
        "github_url": "https://github.com/example"
      },
      {
        "project": "Task Management App",
        "description": "Collaborative productivity tool for teams",
        "technologies": ["Vue.js", "Express", "PostgreSQL"],
        "image": "task-app-preview.jpg",
        "live_url": "https://example.com",
        "github_url": "https://github.com/example"
      }
    ],
    "contact": {
      "email": "contact@example.com",
      "phone": "+1-234-567-8900",
      "location": "San Francisco, CA",
      "social": {
        "linkedin": "https://linkedin.com/in/example",
        "github": "https://github.com/example",
        "twitter": "https://twitter.com/example"
      }
    }
  }
};

const SAMPLE_TEXT = `Welcome to Our Amazing Service

We provide cutting-edge solutions for modern businesses.

Our Services:
- Web Development
- Mobile Applications
- UI/UX Design
- Digital Marketing

Why Choose Us?
1. 10+ years of experience
2. 500+ satisfied clients
3. 24/7 customer support
4. Competitive pricing

Contact us today to get started!

Email: info@example.com
Phone: (555) 123-4567
Website: www.example.com`;

const HTML_TEMPLATES = {
  'business-card': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Business Card</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        body { 
            font-family: 'Arial', sans-serif; 
            margin: 0; 
            padding: 20px; 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            min-height: 100vh;
        }
        .card { 
            background: white; 
            padding: 40px; 
            border-radius: 15px; 
            box-shadow: 0 20px 60px rgba(0,0,0,0.3); 
            max-width: 450px;
        }
        .name { 
            font-size: 32px; 
            font-weight: bold; 
            color: #333; 
            margin-bottom: 10px; 
        }
        .title { 
            font-size: 20px; 
            color: #666; 
            margin-bottom: 30px; 
            padding-bottom: 20px;
            border-bottom: 2px solid #f0f0f0;
        }
        .contact { 
            margin: 15px 0; 
            color: #555;
            font-size: 16px;
            display: flex;
            align-items: center;
        }
        .icon { 
            margin-right: 15px; 
            color: #667eea;
            width: 20px;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="card">
        <div class="name">John Doe</div>
        <div class="title">Senior Web Developer</div>
        <div class="contact"><i class="fas fa-envelope icon"></i>john@example.com</div>
        <div class="contact"><i class="fas fa-phone icon"></i>(555) 123-4567</div>
        <div class="contact"><i class="fas fa-map-marker-alt icon"></i>San Francisco, CA</div>
        <div class="contact"><i class="fas fa-globe icon"></i>www.johndoe.com</div>
    </div>
</body>
</html>`,
  'portfolio': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Portfolio</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 80px 20px; text-align: center; }
        .header h1 { font-size: 48px; margin-bottom: 10px; }
        .header p { font-size: 20px; opacity: 0.9; }
        .container { max-width: 1200px; margin: 0 auto; padding: 60px 20px; }
        .section { margin-bottom: 60px; }
        .section h2 { font-size: 32px; margin-bottom: 30px; color: #667eea; border-bottom: 3px solid #667eea; padding-bottom: 10px; }
        .skills { display: flex; flex-wrap: wrap; gap: 10px; }
        .skill { background: #f0f0f0; padding: 10px 20px; border-radius: 25px; font-size: 14px; }
        .projects { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 30px; }
        .project { background: white; border: 1px solid #e0e0e0; border-radius: 10px; padding: 30px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); transition: transform 0.3s; }
        .project:hover { transform: translateY(-5px); box-shadow: 0 10px 30px rgba(0,0,0,0.15); }
        .project h3 { color: #667eea; margin-bottom: 15px; }
        .contact-info { background: #f9f9f9; padding: 30px; border-radius: 10px; }
        .contact-item { margin: 15px 0; font-size: 18px; }
        .contact-item i { color: #667eea; margin-right: 10px; width: 25px; }
    </style>
</head>
<body>
    <div class="header">
        <h1>Jane Smith</h1>
        <p>Full Stack Developer &amp; Designer</p>
    </div>
    <div class="container">
        <div class="section">
            <h2><i class="fas fa-user"></i> About Me</h2>
            <p>Passionate developer with expertise in creating beautiful, functional web applications. I love bringing ideas to life through code.</p>
        </div>
        <div class="section">
            <h2><i class="fas fa-code"></i> Skills</h2>
            <div class="skills">
                <span class="skill">JavaScript</span>
                <span class="skill">React</span>
                <span class="skill">Node.js</span>
                <span class="skill">Python</span>
                <span class="skill">CSS/SASS</span>
                <span class="skill">MongoDB</span>
            </div>
        </div>
        <div class="section">
            <h2><i class="fas fa-briefcase"></i> Projects</h2>
            <div class="projects">
                <div class="project">
                    <h3>E-commerce Platform</h3>
                    <p>A full-featured online shopping platform with payment integration and admin dashboard.</p>
                </div>
                <div class="project">
                    <h3>Social Media App</h3>
                    <p>Real-time social networking application with chat and media sharing capabilities.</p>
                </div>
            </div>
        </div>
        <div class="section">
            <h2><i class="fas fa-envelope"></i> Contact</h2>
            <div class="contact-info">
                <div class="contact-item"><i class="fas fa-envelope"></i> jane@example.com</div>
                <div class="contact-item"><i class="fas fa-phone"></i> (555) 987-6543</div>
                <div class="contact-item"><i class="fas fa-map-marker-alt"></i> New York, NY</div>
            </div>
        </div>
    </div>
</body>
</html>`,
  'blog-post': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Blog Post</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Georgia', serif; line-height: 1.8; color: #333; background: #f9f9f9; }
        .container { max-width: 800px; margin: 0 auto; background: white; box-shadow: 0 0 30px rgba(0,0,0,0.1); }
        .header { padding: 60px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; }
        .header h1 { font-size: 42px; margin-bottom: 15px; }
        .meta { opacity: 0.9; font-size: 14px; }
        .meta i { margin-right: 8px; }
        .content { padding: 40px; }
        .content p { margin-bottom: 20px; font-size: 18px; }
        .content h2 { margin-top: 40px; margin-bottom: 20px; color: #667eea; }
        .quote { border-left: 4px solid #667eea; padding-left: 20px; margin: 30px 0; font-style: italic; color: #666; }
        .author { margin-top: 40px; padding: 30px; background: #f5f5f5; border-radius: 10px; display: flex; align-items: center; gap: 20px; }
        .author-avatar { width: 80px; height: 80px; border-radius: 50%; background: #667eea; display: flex; align-items: center; justify-content: center; color: white; font-size: 32px; }
        .author-info h3 { margin-bottom: 5px; }
        .author-info p { color: #666; font-size: 14px; }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>The Future of Web Development</h1>
            <div class="meta">
                <i class="fas fa-calendar"></i> October 27, 2025
                <span style="margin: 0 10px;">•</span>
                <i class="fas fa-clock"></i> 5 min read
            </div>
        </div>
        <div class="content">
            <p>The landscape of web development is constantly evolving, with new technologies and frameworks emerging at a rapid pace. In this article, we explore the trends shaping the future of web development.</p>
            
            <h2>The Rise of AI in Development</h2>
            <p>Artificial Intelligence is transforming how we build websites and applications. From automated testing to intelligent code suggestions, AI tools are making developers more productive than ever before.</p>
            
            <div class="quote">
                "The best way to predict the future is to invent it." - Alan Kay
            </div>
            
            <h2>Modern Framework Evolution</h2>
            <p>Frameworks like React, Vue, and Svelte continue to push the boundaries of what's possible in web development. Each brings unique approaches to building interactive user interfaces.</p>
            
            <p>As we look ahead, one thing is certain: the web will continue to be a platform for innovation and creativity. The tools we use may change, but the fundamental goal remains the same - creating great experiences for users.</p>
            
            <div class="author">
                <div class="author-avatar"><i class="fas fa-user"></i></div>
                <div class="author-info">
                    <h3>Alex Johnson</h3>
                    <p>Senior Web Developer &amp; Technology Writer</p>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`,
  'landing-page': `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Landing Page</title>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: 'Arial', sans-serif; line-height: 1.6; color: #333; }
        .hero { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 100px 20px; text-align: center; }
        .hero h1 { font-size: 56px; margin-bottom: 20px; }
        .hero p { font-size: 24px; margin-bottom: 40px; opacity: 0.95; }
        .cta-button { background: white; color: #667eea; padding: 18px 40px; border: none; border-radius: 50px; font-size: 18px; font-weight: bold; cursor: pointer; box-shadow: 0 10px 30px rgba(0,0,0,0.2); transition: transform 0.3s; }
        .cta-button:hover { transform: translateY(-3px); box-shadow: 0 15px 40px rgba(0,0,0,0.3); }
        .features { max-width: 1200px; margin: 80px auto; padding: 0 20px; display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 40px; }
        .feature { text-align: center; padding: 40px; border-radius: 15px; background: white; box-shadow: 0 5px 20px rgba(0,0,0,0.08); transition: transform 0.3s; }
        .feature:hover { transform: translateY(-10px); box-shadow: 0 15px 40px rgba(0,0,0,0.12); }
        .feature-icon { font-size: 48px; color: #667eea; margin-bottom: 20px; }
        .feature h3 { font-size: 24px; margin-bottom: 15px; color: #333; }
        .feature p { color: #666; line-height: 1.8; }
        .footer { background: #2c3e50; color: white; padding: 40px 20px; text-align: center; }
    </style>
</head>
<body>
    <div class="hero">
        <h1>Welcome to the Future</h1>
        <p>Transforming ideas into reality with cutting-edge technology</p>
        <button class="cta-button">Get Started Today</button>
    </div>
    
    <div class="features">
        <div class="feature">
            <div class="feature-icon"><i class="fas fa-rocket"></i></div>
            <h3>Lightning Fast</h3>
            <p>Experience blazing-fast performance that keeps your users engaged and happy.</p>
        </div>
        <div class="feature">
            <div class="feature-icon"><i class="fas fa-shield-alt"></i></div>
            <h3>Secure & Reliable</h3>
            <p>Enterprise-grade security ensures your data is always protected.</p>
        </div>
        <div class="feature">
            <div class="feature-icon"><i class="fas fa-mobile-alt"></i></div>
            <h3>Mobile Ready</h3>
            <p>Fully responsive design that works perfectly on all devices.</p>
        </div>
    </div>
    
    <div class="footer">
        <p>&copy; 2025 Your Company. All rights reserved.</p>
    </div>
</body>
</html>`
};

// State management
let currentJsonOutput = '';
let currentTextOutput = '';
let currentEditorOutput = '';

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  initTabs();
  initJsonConverter();
  initTextConverter();
  initEditor();
});

// Tab functionality
function initTabs() {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const tabPanes = document.querySelectorAll('.tab-pane');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.dataset.tab;

      // Remove active class from all tabs and panes
      tabBtns.forEach(b => b.classList.remove('active'));
      tabPanes.forEach(p => p.classList.remove('active'));

      // Add active class to clicked tab and corresponding pane
      btn.classList.add('active');
      document.getElementById(targetTab).classList.add('active');
    });
  });
}

// JSON Converter
function initJsonConverter() {
  const jsonInput = document.getElementById('json-input');
  const jsonOutput = document.getElementById('json-output');
  const convertBtn = document.getElementById('convert-json');
  const loadSampleBtn = document.getElementById('load-sample-json');
  const clearBtn = document.getElementById('clear-json');
  const copyBtn = document.getElementById('copy-json-output');
  const previewBtn = document.getElementById('preview-json-output');
  const downloadHtmlBtn = document.getElementById('download-json-html');
  const downloadJspBtn = document.getElementById('download-json-jsp');

  loadSampleBtn.addEventListener('click', () => {
    jsonInput.value = JSON.stringify(SAMPLE_JSON, null, 2);
    showToast('Sample JSON loaded!', 'success');
  });

  clearBtn.addEventListener('click', () => {
    jsonInput.value = '';
    jsonOutput.innerHTML = '<div class="placeholder"><i class="fas fa-sparkles"></i><p>Your beautiful HTML will appear here</p></div>';
    currentJsonOutput = '';
  });

  convertBtn.addEventListener('click', () => {
    const jsonText = jsonInput.value.trim();
    if (!jsonText) {
      showToast('Please enter JSON data', 'error');
      return;
    }

    try {
      const jsonData = JSON.parse(jsonText);
      const html = jsonToHtml(jsonData);
      currentJsonOutput = html;
      jsonOutput.innerHTML = html;
      showToast('JSON converted successfully!', 'success');
    } catch (error) {
      showToast('Invalid JSON format', 'error');
    }
  });

  copyBtn.addEventListener('click', () => copyToClipboard(currentJsonOutput, 'HTML copied to clipboard!'));
  previewBtn.addEventListener('click', () => previewHtml(currentJsonOutput));
  downloadHtmlBtn.addEventListener('click', () => downloadFile(currentJsonOutput, 'converted.html', 'text/html'));
  downloadJspBtn.addEventListener('click', () => downloadFile(currentJsonOutput, 'converted.jsp', 'text/plain'));
}

// Text Converter
function initTextConverter() {
  const textInput = document.getElementById('text-input');
  const textOutput = document.getElementById('text-output');
  const convertBtn = document.getElementById('convert-text');
  const loadSampleBtn = document.getElementById('load-sample-text');
  const clearBtn = document.getElementById('clear-text');
  const conversionType = document.getElementById('text-conversion-type');
  const copyBtn = document.getElementById('copy-text-output');
  const previewBtn = document.getElementById('preview-text-output');
  const downloadHtmlBtn = document.getElementById('download-text-html');
  const downloadJspBtn = document.getElementById('download-text-jsp');

  loadSampleBtn.addEventListener('click', () => {
    textInput.value = SAMPLE_TEXT;
    showToast('Sample text loaded!', 'success');
  });

  clearBtn.addEventListener('click', () => {
    textInput.value = '';
    textOutput.innerHTML = '<div class="placeholder"><i class="fas fa-sparkles"></i><p>Your converted HTML will appear here</p></div>';
    currentTextOutput = '';
  });

  convertBtn.addEventListener('click', () => {
    const text = textInput.value.trim();
    if (!text) {
      showToast('Please enter text', 'error');
      return;
    }

    const type = conversionType.value;
    const html = textToHtml(text, type);
    currentTextOutput = html;
    textOutput.innerHTML = html;
    showToast('Text converted successfully!', 'success');
  });

  copyBtn.addEventListener('click', () => copyToClipboard(currentTextOutput, 'HTML copied to clipboard!'));
  previewBtn.addEventListener('click', () => previewHtml(currentTextOutput));
  downloadHtmlBtn.addEventListener('click', () => downloadFile(currentTextOutput, 'converted.html', 'text/html'));
  downloadJspBtn.addEventListener('click', () => downloadFile(currentTextOutput, 'converted.jsp', 'text/plain'));
}

// HTML Editor
function initEditor() {
  const editor = document.getElementById('html-editor');
  const preview = document.getElementById('preview-frame');
  const templateSelect = document.getElementById('template-select');
  const clearBtn = document.getElementById('clear-editor');
  const updateBtn = document.getElementById('update-preview');
  const copyBtn = document.getElementById('copy-editor-output');
  const previewBtn = document.getElementById('preview-editor-output');
  const downloadHtmlBtn = document.getElementById('download-editor-html');
  const downloadJspBtn = document.getElementById('download-editor-jsp');

  templateSelect.addEventListener('change', (e) => {
    const template = e.target.value;
    if (template && HTML_TEMPLATES[template]) {
      editor.value = HTML_TEMPLATES[template];
      updatePreview();
      showToast('Template loaded!', 'success');
    }
  });

  clearBtn.addEventListener('click', () => {
    editor.value = '';
    preview.innerHTML = '<div class="placeholder"><i class="fas fa-eye"></i><p>Live preview will appear here</p></div>';
    currentEditorOutput = '';
    templateSelect.value = '';
  });

  updateBtn.addEventListener('click', updatePreview);

  // Auto-update on typing (debounced)
  let timeout;
  editor.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(updatePreview, 1000);
  });

  function updatePreview() {
    const code = editor.value.trim();
    if (!code) {
      preview.innerHTML = '<div class="placeholder"><i class="fas fa-eye"></i><p>Live preview will appear here</p></div>';
      currentEditorOutput = '';
      return;
    }

    currentEditorOutput = code;
    preview.innerHTML = code;
  }

  copyBtn.addEventListener('click', () => copyToClipboard(currentEditorOutput, 'Code copied to clipboard!'));
  previewBtn.addEventListener('click', () => previewHtml(currentEditorOutput));
  downloadHtmlBtn.addEventListener('click', () => downloadFile(currentEditorOutput, 'edited.html', 'text/html'));
  downloadJspBtn.addEventListener('click', () => downloadFile(currentEditorOutput, 'edited.jsp', 'text/plain'));
}

// JSON to HTML Converter Function
function jsonToHtml(data, level = 0) {
  const indent = '  '.repeat(level);
  let html = '';

  if (typeof data === 'object' && data !== null) {
    if (Array.isArray(data)) {
      html += `<ul style="list-style: none; padding-left: ${level > 0 ? '20px' : '0'}; margin: 10px 0;">`;
      data.forEach(item => {
        html += '<li style="margin: 8px 0;">';
        if (typeof item === 'object') {
          html += jsonToHtml(item, level + 1);
        } else {
          html += `<i class="fas fa-check-circle" style="color: #667eea; margin-right: 8px;"></i><span>${escapeHtml(String(item))}</span>`;
        }
        html += '</li>';
      });
      html += '</ul>';
    } else {
      html += `<div style="margin: 15px 0; padding: 15px; background: ${level === 0 ? 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' : 'rgba(255,255,255,0.8)'}; border-radius: 10px; border-left: 4px solid #667eea; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">`;
      
      for (const [key, value] of Object.entries(data)) {
        const formattedKey = key.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
        
        if (typeof value === 'object' && value !== null) {
          html += `<div style="margin: 15px 0;"><h${Math.min(level + 2, 6)} style="color: #667eea; margin-bottom: 10px; font-size: ${20 - level * 2}px;"><i class="fas fa-folder-open" style="margin-right: 8px;"></i>${formattedKey}</h${Math.min(level + 2, 6)}>${jsonToHtml(value, level + 1)}</div>`;
        } else {
          let icon = 'fa-info-circle';
          if (key.includes('email')) icon = 'fa-envelope';
          else if (key.includes('phone')) icon = 'fa-phone';
          else if (key.includes('url') || key.includes('link') || key.includes('website')) icon = 'fa-link';
          else if (key.includes('location') || key.includes('address')) icon = 'fa-map-marker-alt';
          else if (key.includes('name') || key.includes('title')) icon = 'fa-tag';
          else if (key.includes('date') || key.includes('time')) icon = 'fa-calendar';
          
          html += `<div style="margin: 10px 0; padding: 8px 0; border-bottom: 1px solid rgba(102, 126, 234, 0.1);"><strong style="color: #555; font-size: 14px;"><i class="fas ${icon}" style="color: #667eea; margin-right: 8px; width: 20px;"></i>${formattedKey}:</strong> <span style="color: #333; margin-left: 8px;">${escapeHtml(String(value))}</span></div>`;
        }
      }
      
      html += '</div>';
    }
  } else {
    html += `<span>${escapeHtml(String(data))}</span>`;
  }

  return html;
}

// Text to HTML Converter Function
function textToHtml(text, type) {
  const lines = text.split('\n');
  let html = '<div style="font-family: Arial, sans-serif; line-height: 1.8; color: #333; max-width: 800px;">';

  if (type === 'auto') {
    let inList = false;
    let listType = '';

    lines.forEach((line, index) => {
      const trimmedLine = line.trim();

      if (!trimmedLine) {
        if (inList) {
          html += listType === 'ul' ? '</ul>' : '</ol>';
          inList = false;
        }
        html += '<br>';
        return;
      }

      // Check for headings (lines that end without punctuation and are short)
      if (trimmedLine.length < 60 && !trimmedLine.match(/[.!?,;:]$/) && index > 0 && lines[index - 1].trim() === '') {
        if (inList) {
          html += listType === 'ul' ? '</ul>' : '</ol>';
          inList = false;
        }
        html += `<h2 style="color: #667eea; margin-top: 30px; margin-bottom: 15px; font-size: 24px;"><i class="fas fa-star" style="margin-right: 10px;"></i>${escapeHtml(trimmedLine)}</h2>`;
      }
      // Unordered list items
      else if (trimmedLine.match(/^[-•*]\s+/)) {
        if (!inList || listType !== 'ul') {
          if (inList) html += listType === 'ul' ? '</ul>' : '</ol>';
          html += '<ul style="margin: 15px 0; padding-left: 30px;">';
          inList = true;
          listType = 'ul';
        }
        html += `<li style="margin: 8px 0;"><i class="fas fa-check-circle" style="color: #667eea; margin-right: 8px;"></i>${escapeHtml(trimmedLine.replace(/^[-•*]\s+/, ''))}</li>`;
      }
      // Ordered list items
      else if (trimmedLine.match(/^\d+\.\s+/)) {
        if (!inList || listType !== 'ol') {
          if (inList) html += listType === 'ul' ? '</ul>' : '</ol>';
          html += '<ol style="margin: 15px 0; padding-left: 30px; counter-reset: item;">';
          inList = true;
          listType = 'ol';
        }
        html += `<li style="margin: 8px 0;">${escapeHtml(trimmedLine.replace(/^\d+\.\s+/, ''))}</li>`;
      }
      // Regular paragraphs
      else {
        if (inList) {
          html += listType === 'ul' ? '</ul>' : '</ol>';
          inList = false;
        }
        
        // Check if line contains email, phone, or URL
        let processedLine = escapeHtml(trimmedLine);
        if (trimmedLine.match(/[\w.-]+@[\w.-]+\.\w+/)) {
          processedLine = `<i class="fas fa-envelope" style="color: #667eea; margin-right: 8px;"></i>${processedLine}`;
        } else if (trimmedLine.match(/\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}/)) {
          processedLine = `<i class="fas fa-phone" style="color: #667eea; margin-right: 8px;"></i>${processedLine}`;
        } else if (trimmedLine.match(/www\.|https?:\/\//)) {
          processedLine = `<i class="fas fa-globe" style="color: #667eea; margin-right: 8px;"></i>${processedLine}`;
        }
        
        html += `<p style="margin: 15px 0; font-size: 16px;">${processedLine}</p>`;
      }
    });

    if (inList) {
      html += listType === 'ul' ? '</ul>' : '</ol>';
    }
  } else if (type === 'paragraphs') {
    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (trimmedLine) {
        html += `<p style="margin: 15px 0; font-size: 16px;">${escapeHtml(trimmedLine)}</p>`;
      }
    });
  } else if (type === 'paragraphs-breaks') {
    lines.forEach(line => {
      const trimmedLine = line.trim();
      if (trimmedLine) {
        html += `<p style="margin: 15px 0; font-size: 16px;">${escapeHtml(trimmedLine)}</p>`;
      } else {
        html += '<br>';
      }
    });
  } else if (type === 'breaks') {
    html += lines.map(line => escapeHtml(line)).join('<br>');
  }

  html += '</div>';
  return html;
}

// Utility Functions
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function copyToClipboard(text, message) {
  if (!text) {
    showToast('Nothing to copy', 'error');
    return;
  }

  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  
  try {
    document.execCommand('copy');
    showToast(message, 'success');
  } catch (err) {
    showToast('Failed to copy', 'error');
  }
  
  document.body.removeChild(textarea);
}

function previewHtml(html) {
  if (!html) {
    showToast('Nothing to preview', 'error');
    return;
  }

  const previewWindow = window.open('', '_blank');
  previewWindow.document.write(html);
  previewWindow.document.close();
}

function downloadFile(content, filename, mimeType) {
  if (!content) {
    showToast('Nothing to download', 'error');
    return;
  }

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
  
  showToast(`Downloaded as ${filename}`, 'success');
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.className = `toast show ${type}`;
  
  setTimeout(() => {
    toast.classList.remove('show');
  }, 3000);
}