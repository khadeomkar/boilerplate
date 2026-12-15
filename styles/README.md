# Styles Directory

This directory contains global stylesheets and common component styles for the project.

## Files

- **styles.css** - Main global styles and layout
- **forms.css** - Common form element styles (inputs, selects, checkboxes, buttons)
- **fonts.css** - Font definitions
- **lazy-styles.css** - Styles loaded lazily for performance

## Common Form Styles (`forms.css`)

The `forms.css` file provides reusable styles for all form elements across the project. These styles ensure consistency and reduce code duplication.

### Available Classes

#### Input Fields

```html
<!-- Basic input -->
<input type="text" class="form-input" placeholder="Enter text">

<!-- Input with icon (requires container) -->
<div class="form-input-container">
  <svg class="form-input-icon">...</svg>
  <input type="text" class="form-input form-input-with-icon" placeholder="Search">
</div>

<!-- Input with clear button -->
<div class="form-input-container">
  <input type="search" class="form-input form-input-with-button" placeholder="Search">
  <button class="form-input-clear visible">&times;</button>
</div>
```

**Classes:**
- `.form-input` - Base input styling
- `.form-input-with-icon` - Input with left icon (adds left padding)
- `.form-input-with-button` - Input with right button (adds right padding)
- `.form-input-container` - Wrapper for positioning icons/buttons
- `.form-input-icon` - Icon positioned inside input (left side)
- `.form-input-clear` - Clear/close button inside input (right side)
- `.form-input.error` - Error state styling
- `.form-input.success` - Success state styling

#### Select Dropdowns

```html
<!-- Basic select -->
<select class="form-select">
  <option value="">Choose an option</option>
  <option value="1">Option 1</option>
  <option value="2">Option 2</option>
</select>

<!-- Select with open state (toggle .open class with JS) -->
<select class="form-select open">...</select>
```

**Classes:**
- `.form-select` - Base select styling with custom dropdown arrow
- `.form-select.open` - Open state (arrow rotates up)
- `.form-select:disabled` - Disabled state

#### Checkboxes

```html
<!-- Single checkbox -->
<label class="form-checkbox-wrapper">
  <input type="checkbox" value="option1">
  <span>Option 1</span>
</label>

<!-- Checkbox group (vertical) -->
<div class="form-checkbox-group">
  <label class="form-checkbox-wrapper">
    <input type="checkbox" value="option1">
    <span>Option 1</span>
  </label>
  <label class="form-checkbox-wrapper">
    <input type="checkbox" value="option2">
    <span>Option 2</span>
  </label>
</div>

<!-- Checkbox group (horizontal) -->
<div class="form-checkbox-group-horizontal">
  <label class="form-checkbox-wrapper">
    <input type="checkbox" value="option1">
    <span>Option 1</span>
  </label>
  <label class="form-checkbox-wrapper">
    <input type="checkbox" value="option2">
    <span>Option 2</span>
  </label>
</div>
```

**Classes:**
- `.form-checkbox-wrapper` - Checkbox with label wrapper
- `.form-checkbox-group` - Vertical checkbox group
- `.form-checkbox-group-horizontal` - Horizontal checkbox group

#### Buttons

```html
<!-- Primary button -->
<button class="btn btn-primary">Save</button>

<!-- Secondary button -->
<button class="btn btn-secondary">Cancel</button>

<!-- Tertiary/Ghost button -->
<button class="btn btn-tertiary">Learn More</button>

<!-- Danger button -->
<button class="btn btn-danger">Delete</button>

<!-- Button sizes -->
<button class="btn btn-primary btn-sm">Small</button>
<button class="btn btn-primary">Default</button>
<button class="btn btn-primary btn-lg">Large</button>

<!-- Button with icon -->
<button class="btn btn-primary btn-icon">
  <svg>...</svg>
  <span>Save</span>
</button>

<!-- Icon-only button -->
<button class="btn btn-secondary btn-icon-only">
  <svg>...</svg>
</button>

<!-- Button group -->
<div class="btn-group">
  <button class="btn btn-primary">Save</button>
  <button class="btn btn-secondary">Cancel</button>
</div>
```

**Classes:**
- `.btn` - Base button styling (required)
- `.btn-primary` - Primary action button (blue)
- `.btn-secondary` - Secondary action button (white/gray)
- `.btn-tertiary` - Tertiary/ghost button (transparent)
- `.btn-danger` - Danger/delete button (red)
- `.btn-sm` - Small button size
- `.btn-lg` - Large button size
- `.btn-icon` - Button with icon
- `.btn-icon-only` - Icon-only button (square)
- `.btn-group` - Button group container

#### Form Groups

```html
<!-- Form group with label and input -->
<div class="form-group">
  <label class="form-label">Email Address</label>
  <input type="email" class="form-input" placeholder="Enter your email">
  <span class="form-help-text">We'll never share your email</span>
</div>

<!-- Form group with required field -->
<div class="form-group">
  <label class="form-label form-label-required">Password</label>
  <input type="password" class="form-input">
</div>

<!-- Form group with error -->
<div class="form-group">
  <label class="form-label">Username</label>
  <input type="text" class="form-input error" value="ab">
  <span class="form-error-text">Username must be at least 3 characters</span>
</div>
```

**Classes:**
- `.form-group` - Form field container with spacing
- `.form-label` - Label styling
- `.form-label-required` - Adds red asterisk (*)
- `.form-help-text` - Helper text below input
- `.form-error-text` - Error message text

## Usage Examples

### Example 1: Search Input with Icon and Clear Button

```html
<div class="form-input-container">
  <svg class="form-input-icon" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <path d="M16.9,15.5c2.4-3.2,2.2-7.7-0.7-10.6..."/>
  </svg>
  <input 
    type="search" 
    class="form-input form-input-with-icon form-input-with-button" 
    placeholder="Search..."
  >
  <button class="form-input-clear" aria-label="Clear search">&times;</button>
</div>
```

### Example 2: Filter Form with Multiple Elements

```html
<div class="form-group">
  <label class="form-label">Category</label>
  <select class="form-select">
    <option value="">All Categories</option>
    <option value="tech">Technology</option>
    <option value="design">Design</option>
  </select>
</div>

<div class="form-group">
  <label class="form-label">Options</label>
  <div class="form-checkbox-group-horizontal">
    <label class="form-checkbox-wrapper">
      <input type="checkbox" value="featured">
      <span>Featured</span>
    </label>
    <label class="form-checkbox-wrapper">
      <input type="checkbox" value="new">
      <span>New</span>
    </label>
  </div>
</div>

<div class="btn-group">
  <button class="btn btn-primary">Apply Filters</button>
  <button class="btn btn-secondary">Clear</button>
</div>
```

### Example 3: Custom Styling While Using Base Classes

You can extend the common classes with your own specific styles:

```css
/* In your component CSS file */
.my-custom-select {
  /* Inherits from .form-select */
  min-width: 200px; /* Custom width */
}

.my-custom-button {
  /* Inherits from .btn and .btn-primary */
  font-size: 16px; /* Custom font size */
}
```

```html
<select class="form-select my-custom-select">...</select>
<button class="btn btn-primary my-custom-button">Submit</button>
```

## Benefits

1. **Consistency** - All form elements look and behave the same across the project
2. **Maintainability** - Update styles in one place to affect all form elements
3. **Reduced Code** - No need to rewrite common form styles
4. **Accessibility** - Built-in focus states and proper styling
5. **Responsive** - Mobile-friendly by default

## Color Variables

The form styles use CSS variables defined in `styles.css`:

- `--together-blue` - Primary blue color (#003963)
- `--highmark-blue` - Secondary blue color (#008DD1)
- `--danger-red` - Danger/error color (#dc2626)
- `--danger-red-dark` - Darker danger color for hover states (#b91c1c)
- `--success-green` - Success color (#16a34a)
- `--success-green-dark` - Darker success color for hover states (#15803d)
- `--white` - White color (#FFFFFF)
- `--black` - Black/dark text color (#1A1A1E)
- `--n100` to `--n900` - Neutral color scale
- And more...

## Browser Support

These styles support all modern browsers including:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Need Help?

If you need a form element style that doesn't exist yet, consider:
1. Adding it to `forms.css` if it's reusable
2. Creating a component-specific style if it's unique
3. Extending existing classes with custom CSS
