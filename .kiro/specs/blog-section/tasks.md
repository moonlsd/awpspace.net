# Implementation Plan: Blog Section

## Overview

This plan implements a static Blog section for the AwpSpace portfolio website. The implementation follows the existing static HTML/CSS/JS architecture using Bootstrap 3, jQuery, and Font Awesome 4.2. The blog consists of a listing page (`blog.html`), individual post pages in a `blog/` directory, a dedicated stylesheet (`css/blog.css`), and a small JavaScript file (`js/blog.js`) for category filtering. No build tools or server-side processing are required.

## Tasks

- [x] 1. Create blog stylesheet and establish visual foundation
  - [x] 1.1 Create `css/blog.css` with blog-specific styles
    - Create the blog stylesheet with styles for: blog header section, post card component (image container, content area, hover effects), category filter bar, category badge styling, blog article typography (headings, paragraphs, lists, code blocks with #1e2429 background), previous/next navigation links, and "Back to Blog" link
    - Use Montserrat for headings, Lato for body text, accent color #c59a6d, dark background #282f35, dark text #222222
    - Follow existing section pattern: centered titles, horizontal rule dividers, 60px vertical padding
    - Include responsive adjustments: post cards at `col-md-4 col-sm-6`, blog article max-width 800px centered, full-width images below 768px
    - _Requirements: 7.1, 7.2, 7.3, 7.4, 4.1, 4.2, 4.3, 4.4_

- [x] 2. Create blog listing page
  - [x] 2.1 Create `blog.html` with page structure, navigation, header, post grid, and footer
    - Copy the document head from `index.html` (meta, favicons, CSS links) and update the title to "Blog | AwpSpace - Mobile Design & Development"
    - Include the same off-canvas navigation menu as `index.html`, adding a "Blog" link between "Portfolio" and "About Us", with the Blog link marked as active
    - Add blog header section with centered "Blog" title, horizontal rule, and subtitle text
    - Add category filter section with "All", "Mobile Development", "Web Development", "Cloud & DevOps", and "Company News" links using `data-category` attributes
    - Add post cards grid using Bootstrap 3 `row` with `.col-md-4.col-sm-6` cards, each containing: featured image, category badge, title (linked to post page), date, excerpt (max 150 chars), and "Read More" link
    - Each `.blog-post-card` element must have a `data-category` attribute matching the post's category slug
    - Include the same footer as `index.html`
    - Add `css/blog.css` link and `js/blog.js` script reference
    - Include at least 3 sample blog posts (one per category) as placeholder content
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 3.1, 3.2, 3.3, 5.4, 5.5, 6.4_

  - [x]* 2.2 Write property test for responsive grid column classes
    - **Property 6: Responsive grid column classes**
    - **Validates: Requirements 4.1**

  - [x]* 2.3 Write property test for post card excerpt length constraint
    - **Property 3: Post card excerpt length constraint**
    - **Validates: Requirements 1.2**

- [x] 3. Implement category filtering JavaScript
  - [x] 3.1 Create `js/blog.js` with jQuery-based category filtering logic
    - On DOM ready, attach click handlers to `.blog-category-filter a` elements
    - On filter click: call `preventDefault()`, read `data-category` from clicked link, toggle `.active` class on filter links, show/hide `.blog-post-card` elements based on matching `data-category` (show all when category is "all")
    - Display a "No posts found in this category" message when no posts match the selected filter
    - Check for existence of filter elements before attaching listeners (graceful degradation if elements not found)
    - _Requirements: 5.1, 5.2, 5.3_

  - [x]* 3.2 Write property test for category filter showing only matching posts
    - **Property 1: Category filter shows only matching posts**
    - **Validates: Requirements 5.1, 5.2, 5.3**

  - [x]* 3.3 Write property test for "All" filter showing every post
    - **Property 2: "All" filter shows every post**
    - **Validates: Requirements 5.3**

- [x] 4. Checkpoint - Verify listing page and filtering
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Create blog post page template and sample posts
  - [x] 5.1 Create `blog/` directory and a sample blog post page (`blog/sample-post.html`)
    - Create a complete blog post page with: document head including unique title in format "[Post Title] | AwpSpace Blog", meta description with post excerpt, Open Graph meta tags (og:title, og:description, og:image, og:url)
    - Include the same off-canvas navigation with "Blog" active
    - Add "Back to Blog" link at the top
    - Add article content area within `col-md-8 col-md-offset-2`: category badge, h1 title, author name with icon, publication date with icon, featured image, and full body content demonstrating headings, paragraphs, lists, inline code, code blocks, images, and hyperlinks
    - Add previous/next post navigation links at the bottom
    - Include footer and script references (paths relative with `../` prefix)
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 6.1, 6.2, 6.3_

  - [x] 5.2 Create two additional sample blog posts in `blog/` directory
    - Create `blog/building-android-apps.html` (category: Mobile Development) and `blog/aws-devops-pipeline.html` (category: Cloud & DevOps)
    - Each post must follow the same template structure as the first sample post
    - Wire up previous/next navigation links between all three posts in chronological order
    - Include unique Open Graph meta tags and post content for each
    - _Requirements: 2.1, 2.6, 6.1, 6.2, 6.3_

  - [x]* 5.3 Write property test for post page title format
    - **Property 4: Post page title format**
    - **Validates: Requirements 6.1**

  - [x]* 5.4 Write property test for Open Graph meta tag completeness
    - **Property 5: Open Graph meta tag completeness**
    - **Validates: Requirements 6.2**

- [x] 6. Integrate blog navigation into existing site pages
  - [x] 6.1 Update navigation menu on `index.html`, `contact.html`, and `policy.html`
    - Add a "Blog" link (`<li><a href="blog.html" class="page-scroll">Blog</a></li>`) between the "Portfolio" and "About Us" menu items in the off-canvas navigation on each existing page
    - _Requirements: 3.1, 3.2_

- [x] 7. Create blog images directory and placeholder assets
  - [x] 7.1 Create `img/blog/` directory with placeholder featured images
    - Create placeholder featured images for the sample blog posts (can be simple colored rectangles or copy existing portfolio images as stand-ins)
    - Ensure image paths referenced in blog.html and blog post pages are valid
    - _Requirements: 1.2, 2.1_

- [x] 8. Final checkpoint - Verify complete integration
  - Ensure all tests pass, ask the user if questions arise.
  - Verify navigation links work across all pages (index.html, contact.html, policy.html, blog.html, blog/*.html)
  - Verify category filtering shows/hides posts correctly
  - Verify responsive layout at desktop, tablet, and mobile breakpoints
  - Verify Open Graph meta tags are present on post pages

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties using fast-check in a JSDOM environment
- Unit tests validate specific examples and edge cases
- This is a static HTML site — no build step, compilation, or server-side code is needed
- All CSS paths in `blog.html` are relative to site root; all paths in `blog/*.html` use `../` prefix
- The sample blog posts serve as templates for future posts

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "7.1"] },
    { "id": 1, "tasks": ["2.1", "3.1"] },
    { "id": 2, "tasks": ["2.2", "2.3", "3.2", "3.3"] },
    { "id": 3, "tasks": ["5.1"] },
    { "id": 4, "tasks": ["5.2", "5.3", "5.4"] },
    { "id": 5, "tasks": ["6.1"] }
  ]
}
```
