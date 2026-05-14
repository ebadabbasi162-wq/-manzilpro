# ManzilPro - Real Estate Website Specification

## 1. Project Overview
- **Project Name**: ManzilPro
- **Type**: Single-page real estate website
- **Core Functionality**: Premium property listings with search filters and contact form
- **Target Users**: Property buyers, renters, and real estate investors

## 2. UI/UX Specification

### Layout Structure
- **Header**: Fixed navigation with logo, nav links, and CTA button
- **Hero Section**: Full-width with search bar overlay
- **Search/Filter Section**: Horizontal filter bar with property type, price range, location, bedrooms
- **Properties Grid**: 3-column responsive grid of property cards
- **Statistics Section**: Premium stats display
- **Contact Section**: Split layout with form and contact info
- **Footer**: Multi-column footer with links and social

### Responsive Breakpoints
- Desktop: 1200px+
- Tablet: 768px - 1199px (2 columns)
- Mobile: < 768px (1 column)

### Visual Design

#### Color Palette
- **Background Primary**: #0D0D0D (near black)
- **Background Secondary**: #1A1A1A (dark gray)
- **Background Card**: #242424 (card surfaces)
- **Accent Gold**: #D4AF37 (premium gold)
- **Accent Gold Light**: #F4D03F (hover gold)
- **Text Primary**: #FFFFFF (white)
- **Text Secondary**: #A0A0A0 (muted gray)
- **Text Muted**: #666666 (subtle text)
- **Border**: #333333 (subtle borders)
- **Success**: #4CAF50 (green)
- **Error**: #F44336 (red)

#### Typography
- **Headings**: "Playfair Display", serif - elegant premium feel
- **Body**: "Outfit", sans-serif - modern clean
- **Logo**: "Playfair Display", 700 weight
- **H1**: 56px / 700
- **H2**: 42px / 600
- **H3**: 24px / 600
- **Body**: 16px / 400
- **Small**: 14px / 400

#### Spacing System
- **Section padding**: 100px vertical
- **Container max-width**: 1400px
- **Card padding**: 24px
- **Grid gap**: 32px
- **Element spacing**: 16px / 24px

#### Visual Effects
- **Card hover**: translateY(-8px) with shadow expansion
- **Gold gradient overlay**: linear-gradient(135deg, #D4AF37, #F4D03F)
- **Subtle glow**: box-shadow with gold at 20% opacity
- **Glass effect**: backdrop-filter blur on header
- **Transitions**: 0.3s ease for all interactive elements

### Components

#### Header
- Logo (left): "ManzilPro" with gold accent on "Pro"
- Navigation (center): Home, Properties, About, Contact
- CTA Button (right): "List Property" with gold background
- Sticky with glass effect on scroll

#### Hero Section
- Full viewport height background
- Subtle geometric pattern overlay
- Large heading: "Find Your Dream Home"
- Subheading: "Discover premium properties in prime locations"
- Search bar with location input, property type dropdown, price range, search button

#### Search Filters
- Horizontal bar below hero
- Filter options: Property Type (All, House, Apartment, Villa, Penthouse), Price Range, Bedrooms, Area
- "Apply Filters" button
- Real-time filtering

#### Property Cards
- Image with overlay badges (Sale/Rent, Featured)
- Property details: title, location, price, beds/baths/sqft
- Icon row for features
- "View Details" button
- Hover lift effect with gold border glow

#### Statistics Section
- 4 stats in row: Properties Listed (500+), Happy Clients (1200+), Cities (50+), Awards (25+)
- Gold accent numbers
- Subtle background pattern

#### Contact Section
- Left: Contact info (phone, email, address, hours)
- Right: Contact form (name, email, phone, message, submit)
- Map placeholder with styled border

#### Footer
- 4 columns: About, Quick Links, Newsletter, Contact
- Social icons row
- Copyright with gold accent

## 3. Functionality Specification

### Core Features
1. **Property Listings**: Display 9 sample properties with images
2. **Search Filters**:
   - Filter by property type (House, Apartment, Villa, Penthouse)
   - Filter by listing type (Sale, Rent)
   - Filter by price range
   - Filter by bedrooms (1, 2, 3, 4+)
3. **Property Cards**: Click to show details (expandable or modal)
4. **Contact Form**: Validation and submission feedback
5. **Smooth Scroll**: Navigation links scroll to sections
6. **Responsive Design**: Fully responsive across devices

### User Interactions
- Filter properties in real-time as user selects options
- Hover effects on all interactive elements
- Form validation with error messages
- Success toast on form submission

### Sample Data
9 properties with varied:
- Types: Houses, Apartments, Villas, Penthouses
- Prices: $250,000 - $5,000,000
- Locations: Beverly Hills, Malibu, Manhattan, Miami Beach, etc.
- Beds/Baths: 1-6 beds, 1-5 baths

## 4. Acceptance Criteria

### Visual Checkpoints
- [ ] Dark premium theme applied consistently
- [ ] Gold accent color visible on buttons, highlights, logo
- [ ] Playfair Display font on headings
- [ ] Property cards display in 3-column grid
- [ ] Hero section fills viewport with search bar
- [ ] All hover effects working (lift, glow)
- [ ] Responsive at all breakpoints

### Functional Checkpoints
- [ ] All 9 properties display on load
- [ ] Filter by property type works
- [ ] Filter by listing type (Sale/Rent) works
- [ ] Filter by price range works
- [ ] Filter by bedrooms works
- [ ] Contact form validates all fields
- [ ] Form shows success message on valid submission
- [ ] Smooth scroll to sections works
- [ ] Header becomes glassy on scroll