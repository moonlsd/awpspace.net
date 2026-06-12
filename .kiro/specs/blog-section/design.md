# Technical Design Document: Blog Section

## Overview

This design specifies the implementation of a Blog section for the AwpSpace static portfolio website. The blog will consist of static HTML pages — a listing page (`blog.html`) and individual post pages (e.g., `blog/post-slug.html`) — that integrate seamlessly with the existing Bootstrap 3, jQuery, and Font Awesome 4.2 tech stack. No server-side processing or build tools are required; the blog is purely static HTML/CSS/JS content served via GitHub Pages.

### Design Goals

- **Consistency**: Match the existing site's visual identity (Montserrat/Lato fonts, #c59a6d accent, #282f35 dark backgrounds)
- **Simplicity**: Static HTML pages with no build step, consistent with the existing site architecture
- **Responsiveness**: Bootstrap 3 grid-based layout that adapts to desktop, tablet, and mobile
- **Discoverability**: SEO-friendly with proper meta tags and Open Graph data
- **Maintainability**: Clear HTML templates and CSS conventions making it easy to add new posts

## Architecture

The blog section follows the same static-site architecture as the rest of awpspace.net. No additional frameworks, static site generators, or build tools are introduced.

```mermaid
graph TD
    A[index.html] -->|Navigation Link| B[blog.html - Listing Page]
    B -->|Post Card Click| C[blog/post-slug.html - Post Page]
    C -->|Back Link| B
    C -->|Prev/Next Links| C
    
    D[css/style.css] -->|Shared Styles| B
    D -->|Shared Styles| C
    E[css/blog.css] -->|Blog-Specific Styles| B
    E[css/blog.css] -->|Blog-Specific Styles| C
    F[js/blog.js] -->|Category Filtering| B
```

### File Structure

```
awpspace.net/
├── blog.html                    # Blog listing page
├── blog/                        # Directory for individual post pages
│   ├── post-1-slug.html
│   ├── post-2-slug.html
│   └── ...
├── css/
│   └── blog.css                 # Blog-specific styles
├── js/
│   └── blog.js                  # Blog-specific JavaScript (category filtering)
└── img/
    └── blog/                    # Blog featured images
        ├── post-1-featured.jpg
        └── ...
```

### Key Architectural Decisions

| Decision | Rationale |
|----------|-----------|
| Static HTML pages (no SSG) | Consistent with existing site; no build tooling needed |
| Separate `blog.css` file | Keeps blog styles isolated; doesn't pollute existing `style.css` |
| `blog/` subdirectory for posts | Organizes post pages cleanly; allows logical URL paths |
| Client-side category filtering via JS | No server needed; simple show/hide with jQuery |
| Bootstrap 3 grid for layout | Reuses existing framework already loaded on site |

## Components and Interfaces

### 1. Blog Listing Page (`blog.html`)

The listing page displays all blog posts as cards in a responsive grid with category filtering.

**Structure:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Standard meta, favicons, CSS (same as index.html) -->
    <title>Blog | AwpSpace - Mobile Design & Development</title>
    <link rel="stylesheet" href="css/blog.css">
</head>
<body>
    <!-- Off Canvas Navigation (same as index.html, with "Blog" active) -->
    
    <!-- Blog Header Section -->
    <div id="blog-header">
        <div class="container text-center">
            <div class="section-title">
                <h2>Blog</h2>
                <hr>
            </div>
            <p>Insights on mobile development, web technologies, and cloud solutions.</p>
        </div>
    </div>
    
    <!-- Category Filter -->
    <div id="blog-filters">
        <div class="container text-center">
            <ul class="blog-category-filter">
                <li><a href="#" data-category="all" class="active">All</a></li>
                <li><a href="#" data-category="mobile-development">Mobile Development</a></li>
                <li><a href="#" data-category="web-development">Web Development</a></li>
                <li><a href="#" data-category="cloud-devops">Cloud & DevOps</a></li>
                <li><a href="#" data-category="company-news">Company News</a></li>
            </ul>
        </div>
    </div>
    
    <!-- Post Cards Grid -->
    <div id="blog-posts">
        <div class="container">
            <div class="row">
                <!-- Post Card (repeated for each post) -->
                <div class="col-md-4 col-sm-6 blog-post-card" data-category="mobile-development">
                    <div class="post-card">
                        <div class="post-card-image">
                            <img src="img/blog/post-featured.jpg" class="img-responsive" alt="...">
                        </div>
                        <div class="post-card-content">
                            <span class="post-category-badge">Mobile Development</span>
                            <h4 class="post-title"><a href="blog/post-slug.html">Post Title</a></h4>
                            <p class="post-date">January 15, 2024</p>
                            <p class="post-excerpt">First 150 characters of the post content...</p>
                            <a href="blog/post-slug.html" class="read-more">Read More →</a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Footer (same as index.html) -->
    <!-- Scripts (same as index.html + blog.js) -->
</body>
</html>
```

### 2. Blog Post Page (`blog/post-slug.html`)

Individual post pages display full article content with navigation.

**Structure:**
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <!-- Standard meta, favicons, CSS -->
    <title>[Post Title] | AwpSpace Blog</title>
    <meta name="description" content="[Post Excerpt]">
    <meta property="og:title" content="[Post Title]">
    <meta property="og:description" content="[Post Excerpt]">
    <meta property="og:image" content="https://awpspace.net/img/blog/post-featured.jpg">
    <meta property="og:url" content="https://awpspace.net/blog/post-slug.html">
    <link rel="stylesheet" href="../css/blog.css">
</head>
<body>
    <!-- Off Canvas Navigation (same as index.html, with "Blog" active) -->
    
    <!-- Blog Post Header -->
    <div id="blog-post-header">
        <div class="container">
            <a href="../blog.html" class="blog-back-link">
                <span class="fa fa-arrow-left"></span> Back to Blog
            </a>
        </div>
    </div>
    
    <!-- Blog Post Content -->
    <div id="blog-post-content">
        <div class="container">
            <div class="row">
                <div class="col-md-8 col-md-offset-2">
                    <article class="blog-article">
                        <span class="post-category-badge">Mobile Development</span>
                        <h1 class="blog-post-title">Post Title Here</h1>
                        <div class="blog-post-meta">
                            <span class="post-author"><span class="fa fa-user"></span> Author Name</span>
                            <span class="post-date"><span class="fa fa-calendar"></span> January 15, 2024</span>
                        </div>
                        <div class="blog-featured-image">
                            <img src="../img/blog/post-featured.jpg" class="img-responsive" alt="...">
                        </div>
                        <div class="blog-post-body">
                            <!-- Full HTML content: headings, paragraphs, lists, code, images, links -->
                        </div>
                    </article>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Previous/Next Navigation -->
    <div id="blog-post-nav">
        <div class="container">
            <div class="row">
                <div class="col-md-8 col-md-offset-2">
                    <div class="post-nav-links">
                        <a href="previous-post.html" class="post-nav-prev">
                            <span class="fa fa-arrow-left"></span> Previous Post
                        </a>
                        <a href="next-post.html" class="post-nav-next">
                            Next Post <span class="fa fa-arrow-right"></span>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <!-- Footer (same as index.html) -->
    <!-- Scripts (same as index.html) -->
</body>
</html>
```

### 3. Category Filtering Component (`js/blog.js`)

Client-side JavaScript that filters post cards by category using jQuery.

**Interface:**
```javascript
// blog.js - Category filtering for blog listing page
// Dependencies: jQuery (already loaded globally)

// Listens for clicks on .blog-category-filter a elements
// Reads data-category attribute from clicked filter link
// Shows/hides .blog-post-card elements based on matching data-category attribute
// Manages .active class on filter links
```

### 4. Blog Stylesheet (`css/blog.css`)

Dedicated stylesheet for blog-specific styles that extends the existing design system.

**Responsibilities:**
- Blog header section styling
- Post card component styling (image, content, badge, hover effects)
- Category filter bar styling
- Blog post article typography (headings, body, code blocks, images)
- Previous/next navigation styling
- Blog-specific responsive adjustments

## Data Models

Since this is a static HTML site with no database or API, the "data model" is the structure of information embedded in the HTML markup itself.

### Blog Post Data (embedded in HTML)

Each blog post page contains the following data attributes embedded in its markup:

| Field | Type | Location | Description |
|-------|------|----------|-------------|
| Title | String | `<h1 class="blog-post-title">` | The post title |
| Author | String | `<span class="post-author">` | Author display name |
| Publication Date | String | `<span class="post-date">` | Human-readable date (e.g., "January 15, 2024") |
| Category | String | `<span class="post-category-badge">` | One of the four supported categories |
| Featured Image | URL | `<img>` in `.blog-featured-image` | Path to featured image |
| Excerpt | String | `<meta name="description">` | Max 150 characters, used in listing and meta tags |
| Body Content | HTML | `<div class="blog-post-body">` | Full article HTML content |
| Slug | String | Filename (e.g., `post-slug.html`) | URL-friendly identifier |
| Previous Post URL | URL | `.post-nav-prev` href | Link to previous post |
| Next Post URL | URL | `.post-nav-next` href | Link to next post |

### Post Card Data (embedded in listing page HTML)

Each post card on `blog.html` contains:

| Field | Type | Location | Description |
|-------|------|----------|-------------|
| Title | String | `<h4 class="post-title">` | Post title (links to full post) |
| Category | String | `data-category` attribute on `.blog-post-card` | Machine-readable category slug |
| Category Label | String | `<span class="post-category-badge">` | Human-readable category name |
| Publication Date | String | `<p class="post-date">` | Human-readable date |
| Excerpt | String | `<p class="post-excerpt">` | Max 150 characters |
| Featured Image | URL | `<img>` in `.post-card-image` | Path to featured image |
| Post URL | URL | `<a>` href in `.post-title` and `.read-more` | Link to full post page |

### Category Taxonomy

| Category Slug | Display Label | Description |
|---------------|---------------|-------------|
| `mobile-development` | Mobile Development | iOS, Android, cross-platform topics |
| `web-development` | Web Development | Frontend, backend, full-stack web topics |
| `cloud-devops` | Cloud & DevOps | AWS, Azure, GCP, CI/CD, infrastructure |
| `company-news` | Company News | Team updates, announcements, milestones |

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Category filter shows only matching posts

*For any* selection of a category filter, all visible Post_Cards on the Blog_Listing_Page SHALL have a `data-category` attribute that matches the selected category, and all Post_Cards with non-matching categories SHALL be hidden.

**Validates: Requirements 5.1, 5.2, 5.3**

### Property 2: "All" filter shows every post

*For any* blog listing state, when the "All" category filter is selected (or no filter is selected), all Post_Cards SHALL be visible regardless of their `data-category` attribute.

**Validates: Requirements 5.3**

### Property 3: Post card excerpt length constraint

*For any* Post_Card displayed on the Blog_Listing_Page, the excerpt text SHALL contain at most 150 characters.

**Validates: Requirements 1.2**

### Property 4: Post page title format

*For any* Blog_Post_Page, the document title SHALL match the format "[Post Title] | AwpSpace Blog" where [Post Title] is the content of the `<h1 class="blog-post-title">` element.

**Validates: Requirements 6.1**

### Property 5: Open Graph meta tag completeness

*For any* Blog_Post_Page, the page SHALL contain `og:title`, `og:description`, `og:image`, and `og:url` meta tags, and each SHALL have a non-empty `content` attribute.

**Validates: Requirements 6.2**

### Property 6: Responsive grid column classes

*For any* Post_Card container element on the Blog_Listing_Page, it SHALL have the CSS classes `col-md-4` (4/12 = 3 columns on desktop) and `col-sm-6` (6/12 = 2 columns on tablet), ensuring the correct responsive breakpoint behavior.

**Validates: Requirements 4.1**

## Error Handling

Since this is a static HTML site with no server-side logic or API calls, error handling is minimal and focuses on graceful degradation:

| Scenario | Handling Strategy |
|----------|-------------------|
| JavaScript disabled | Category filter links become non-functional; all posts remain visible (graceful degradation) |
| Missing featured image | Use CSS to display a placeholder background color (#1e2429) in the image container |
| Broken prev/next link | Hide the link element if the href is empty or points to a non-existent page (handled manually during content creation) |
| Category filter with no matching posts | Display a "No posts found in this category" message (hidden by default, shown via JS) |
| CSS fails to load | Content remains readable due to semantic HTML structure |
| Blog.css fails to load | Blog still renders using base Bootstrap 3 styles; appearance degrades but remains usable |

### JavaScript Error Prevention

- The `blog.js` script checks for the existence of filter elements before attaching event listeners
- `preventDefault()` is called on filter link clicks to avoid page navigation
- Category matching uses simple string comparison on `data-category` attributes

## Testing Strategy

### Unit Testing Approach

Since this is a static HTML/CSS/JS site without a build system or test framework, testing is performed through:

1. **Manual Visual Testing**: Verify layout matches design across breakpoints (desktop, tablet, mobile)
2. **HTML Validation**: Use W3C Validator to check all blog pages for valid HTML5 markup
3. **Link Verification**: Check all internal links (navigation, post cards, prev/next) resolve correctly
4. **Cross-browser Testing**: Verify in Chrome, Firefox, Safari, and Edge

### Property-Based Testing

The category filtering logic in `blog.js` is suitable for property-based testing since it contains pure DOM manipulation logic that should hold universal properties across any set of posts and categories.

**Testing Library**: [fast-check](https://github.com/dubzzz/fast-check) (JavaScript property-based testing library)

**Configuration**:
- Minimum 100 iterations per property test
- Tests run in a JSDOM environment to simulate DOM manipulation

**Property Test Tags**:
- Feature: blog-section, Property 1: Category filter shows only matching posts
- Feature: blog-section, Property 2: "All" filter shows every post
- Feature: blog-section, Property 3: Post card excerpt length constraint
- Feature: blog-section, Property 4: Post page title format
- Feature: blog-section, Property 5: Open Graph meta tag completeness
- Feature: blog-section, Property 6: Responsive grid column classes

### Integration Testing

| Test | Description |
|------|-------------|
| Navigation menu includes Blog link | Verify all pages (index.html, blog.html, blog/*.html) include the Blog nav link |
| Blog link positioning | Verify Blog appears between Portfolio and About Us in the nav menu |
| Active state on blog pages | Verify Blog link has active class on blog pages |
| Responsive image behavior | Verify images scale correctly below 768px |
| Post body max-width | Verify blog article content does not exceed 800px width |

### Accessibility Testing

- Verify proper heading hierarchy (h1 for post title, h2 for subheadings)
- Verify all images have meaningful alt text
- Verify color contrast meets WCAG AA standards
- Verify keyboard navigation works for category filters
