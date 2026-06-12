# Requirements Document

## Introduction

This document specifies the requirements for adding a Blog section to the AwpSpace static portfolio website (awpspace.net). The blog will allow the team to publish articles about mobile development, web technologies, cloud/DevOps topics, and company news. Since the site is a static HTML/CSS/JS site hosted on GitHub Pages, the blog will be implemented as static HTML pages that integrate with the existing Bootstrap 3 design system and visual identity.

## Glossary

- **Blog_Section**: The collection of pages comprising the blog listing page and individual blog post pages on the AwpSpace website
- **Blog_Listing_Page**: The main blog page that displays a summary of all published blog posts in reverse chronological order
- **Blog_Post_Page**: An individual page dedicated to displaying the full content of a single blog post
- **Post_Card**: A visual component on the Blog_Listing_Page that shows a post's title, excerpt, publication date, category, and featured image
- **Navigation_Menu**: The existing off-canvas side menu that provides links to all site sections
- **Site_Header**: The top navigation area containing the hamburger menu icon for triggering the off-canvas navigation

## Requirements

### Requirement 1: Blog Listing Page

**User Story:** As a visitor, I want to see a list of all blog posts organized by date, so that I can browse available content and find articles of interest.

#### Acceptance Criteria

1. THE Blog_Listing_Page SHALL display Post_Cards for all published blog posts in reverse chronological order (newest first)
2. WHEN a visitor navigates to the Blog_Listing_Page, THE Blog_Listing_Page SHALL display each Post_Card with the post title, publication date, category label, excerpt text (maximum 150 characters), and featured image
3. THE Blog_Listing_Page SHALL use the same visual styling (fonts, colors, spacing) as the existing AwpSpace website sections
4. THE Blog_Listing_Page SHALL include the same off-canvas Navigation_Menu as other pages on the site
5. THE Blog_Listing_Page SHALL be accessible at the URL path `/blog.html` relative to the site root

### Requirement 2: Blog Post Page

**User Story:** As a visitor, I want to read individual blog posts with full content and formatting, so that I can learn from the articles published by the AwpSpace team.

#### Acceptance Criteria

1. THE Blog_Post_Page SHALL display the full post content including the title, author name, publication date, category label, featured image, and body text
2. THE Blog_Post_Page SHALL support standard HTML content formatting including headings, paragraphs, lists, inline code, code blocks, images, and hyperlinks
3. THE Blog_Post_Page SHALL include a navigation link back to the Blog_Listing_Page
4. THE Blog_Post_Page SHALL include the same off-canvas Navigation_Menu as other pages on the site
5. THE Blog_Post_Page SHALL use the same visual styling (fonts, colors, spacing) as the existing AwpSpace website sections
6. WHEN a visitor reaches the end of a blog post, THE Blog_Post_Page SHALL display links to the previous and next posts in chronological order

### Requirement 3: Navigation Integration

**User Story:** As a visitor, I want to access the blog from the site's main navigation, so that I can easily find the blog section from any page on the site.

#### Acceptance Criteria

1. THE Navigation_Menu SHALL include a "Blog" link that navigates to the Blog_Listing_Page
2. THE Navigation_Menu SHALL display the "Blog" link between the "Portfolio" and "About Us" menu items
3. WHEN a visitor is on the Blog_Listing_Page or a Blog_Post_Page, THE Navigation_Menu SHALL highlight the "Blog" link as the active item

### Requirement 4: Responsive Layout

**User Story:** As a mobile user, I want the blog to display correctly on all screen sizes, so that I can read articles comfortably on my phone or tablet.

#### Acceptance Criteria

1. THE Blog_Listing_Page SHALL arrange Post_Cards in a responsive grid layout: 3 columns on desktop (992px and above), 2 columns on tablet (768px to 991px), and 1 column on mobile (below 768px)
2. THE Blog_Post_Page SHALL constrain body text to a maximum readable width of 800px, centered on the page
3. WHEN viewed on screens narrower than 768px, THE Blog_Post_Page SHALL display images at full container width with preserved aspect ratio
4. THE Blog_Section SHALL use the existing Bootstrap 3 grid system for responsive layout behavior

### Requirement 5: Blog Post Metadata and Categories

**User Story:** As a visitor, I want to filter or identify blog posts by category, so that I can find content relevant to my interests.

#### Acceptance Criteria

1. THE Blog_Listing_Page SHALL display a category filter that allows visitors to show only posts belonging to a selected category
2. WHEN a visitor selects a category filter, THE Blog_Listing_Page SHALL display only Post_Cards matching the selected category
3. WHEN no category filter is selected, THE Blog_Listing_Page SHALL display all Post_Cards
4. THE Blog_Section SHALL support the following categories: "Mobile Development", "Web Development", "Cloud & DevOps", and "Company News"
5. THE Post_Card SHALL display the category as a styled label badge

### Requirement 6: SEO and Social Sharing

**User Story:** As a content publisher, I want blog posts to have proper meta tags and structured data, so that they appear correctly in search results and social media shares.

#### Acceptance Criteria

1. THE Blog_Post_Page SHALL include a unique page title in the format "[Post Title] | AwpSpace Blog"
2. THE Blog_Post_Page SHALL include Open Graph meta tags (og:title, og:description, og:image, og:url) for social media sharing
3. THE Blog_Post_Page SHALL include a meta description tag containing the post excerpt
4. THE Blog_Listing_Page SHALL include a page title of "Blog | AwpSpace - Mobile Design & Development"

### Requirement 7: Visual Design Consistency

**User Story:** As a brand stakeholder, I want the blog to match the existing site's visual identity, so that the brand experience remains cohesive.

#### Acceptance Criteria

1. THE Blog_Section SHALL use the Montserrat font for headings and the Lato font for body text, matching the existing site typography
2. THE Blog_Section SHALL use the existing brand color palette: primary accent (#c59a6d), dark background (#282f35), and dark text (#222222)
3. THE Blog_Section SHALL use the existing section styling pattern with centered section titles, horizontal rule dividers, and consistent vertical padding (60px top and bottom)
4. THE Blog_Post_Page SHALL style code blocks with a dark background (#1e2429) consistent with the contact form input styling
