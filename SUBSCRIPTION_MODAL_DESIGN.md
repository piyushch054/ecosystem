# Subscription Details Modal - UI/UX Design Implementation

## Overview
This document describes the accurate implementation of the Subscription Details Modal from the Figma design. The component has been built as a React component using Tailwind CSS.

## Component Structure

### File Location
- **React Component**: `/src/SubscriptionDetailsModal.jsx`
- **Test HTML**: `/subscription-modal-test.html`
- **Demo Page**: `/src/SubscriptionModalDemo.jsx`

## Design Specifications

### Modal Container
- **Background Overlay**: Dark semi-transparent (black 50%)
- **Modal Width**: Maximum 900px width, responsive on smaller screens
- **Border Radius**: 8px rounded corners
- **Shadow**: Elevated shadow for depth
- **Height**: Maximum 90vh with internal scrolling for content overflow

### Header Section
- **Layout**: Flexbox with space-between alignment
- **Background**: White with bottom border (gray-200)
- **Padding**: 24px horizontal, 16px vertical
- **Title**: 
  - Format: "Subscription - [Company Name]"
  - Font Size: 16px (base)
  - Font Weight: 600 (semibold)
  - Color: Gray-900
- **Subtitle**:
  - Format: "[Registration ID] · [Subscription Type]"
  - Font Size: 12px (xs)
  - Color: Gray-500
- **Close Button**:
  - Icon: X (from lucide-react)
  - Size: 20px
  - Color: Gray-400 (hover: Gray-600)

### Key Details Section - 4 Column Grid
The modal displays four key metrics in a responsive grid:

#### Column 1: Card Amount
- **Label**: "CARD AMOUNT" (uppercase, bold, gray-600)
- **Value**: Currency amount (e.g., "₹27,488.00")
- **Font**: Semibold, base size (16px)
- **Color**: Gray-900

#### Column 2: Card Ending Date
- **Label**: "CARD ENDING" (uppercase, bold, gray-600)
- **Value**: Date (e.g., "13 Dec 2025")
- **Font**: Semibold, base size (16px)
- **Color**: Gray-900

#### Column 3: Active/Paid Status
- **Label**: "ACTIVE / PAID" (uppercase, bold, gray-600)
- **Display**: Green dot indicator + "Status" text
- **Dot Size**: 8px diameter
- **Dot Color**: Green-500 (represents active status)
- **Text Color**: Gray-900

#### Column 4: User Count Badge
- **Label**: "STATUS" (uppercase, bold, gray-600)
- **Badge Style**: 
  - Background: Blue-100
  - Text Color: Blue-700
  - Padding: 12px horizontal, 4px vertical
  - Border Radius: Fully rounded
  - Icon: 📊
  - Format: "📊 [Number] Users" (e.g., "📊 248 Users")

### Secondary Details Section - 2 Column Grid
Below the main details:

#### Column 1: Subscription Status
- **Label**: "SUBSCRIPTION STATUS" (uppercase)
- **Value**: "Enabled" or similar status

#### Column 2: Discount
- **Label**: "DISCOUNT" (uppercase)
- **Value**: Percentage (e.g., "0%")

### Licensed ERP Modules Section
- **Title**: "Licensed ERP Modules (55) v1"
  - Number in parentheses indicates total count
  - "v1" in smaller, lighter gray text indicates version
- **Separator**: Top border (gray-200)
- **Tag Styling**:
  - Shape: Fully rounded pills
  - Background: Blue-50
  - Border: 1px blue-200
  - Text Color: Blue-700
  - Font Size: 12px (xs)
  - Font Weight: 500 (medium)
  - Padding: 12px horizontal, 4px vertical
  - Examples: "Organization & Branch Management", "Employee Clocking & Anti-Theft", etc.
- **Expandable**: Shows first 6 modules with "+N more" button to expand/collapse

### Linked Invoices Table Section
- **Title**: "Linked Invoices (2)" - shows count in parentheses
- **Separator**: Top border (gray-200)
- **Table Headers** (all gray-700, bold, xs font):
  - Invoice
  - Date
  - Total
  - Balance
  - Status
  - Action

**Table Row Styling**:
- Border bottom (gray-100)
- Hover background: Gray-50
- Font Size: 14px (sm)
- Text Color: Gray-900
- Font Weight: 500 (medium) for numeric values

**Status Badge Styling**:
- "Sent" status: Blue background (blue-100), Blue text (blue-700)
- "Paid" status: Green background (green-100), Green text (green-700)
- Font: 12px, medium weight

**Action Button**:
- Text: "View"
- Color: Blue-600 (hover: Blue-800)
- Font: Medium weight, sm size
- Icon: ChevronRight (14px)
- Display: Flex with gap between text and icon

### Action Controls Section
- **Separator**: Top border (gray-200)
- **Checkbox**: "Disable Auto-Renew"
  - Standard checkbox styling
  - Text color: Gray-700
  - Font: Medium weight, sm size
- **Button**: "Suspend"
  - Border: 1px gray-300
  - Background: White (hover: Gray-50)
  - Text: Gray-700
  - Padding: 4px horizontal, 4px vertical

### Footer Section
- **Background**: Gray-50
- **Border**: Top border (gray-200)
- **Layout**: Flexbox space-between
- **Padding**: 24px horizontal, 16px vertical

**Left Action**:
- **Text**: "Edit"
- **Style**: Blue link
- **Color**: Blue-600 (hover: Blue-700)
- **Font**: Medium weight, sm size

**Right Action**:
- **Text**: "Generate Cable Invoice"
- **Style**: Primary button
- **Background**: Blue-600 (hover: Blue-700)
- **Text Color**: White
- **Padding**: 16px horizontal, 8px vertical
- **Border Radius**: 8px
- **Font**: Medium weight, sm size

## Color Palette Used

```
Primary Blue:     #2563EB (blue-600)
Light Blue:       #DBEAFE (blue-100)
Blue Text:        #1D4ED8 (blue-700)
Blue Background:  #EFF6FF (blue-50)

Green Success:    #16A34A (green-500)
Green Badge BG:   #DCFCE7 (green-100)
Green Text:       #15803D (green-700)

Gray Text:        #111827 (gray-900)
Gray Light:       #6B7280 (gray-600)
Gray Border:      #E5E7EB (gray-200)
Gray Light Border: #F3F4F6 (gray-100)
Gray Background:  #F9FAFB (gray-50)
Gray Muted:       #9CA3AF (gray-500)
Gray Hover:       #F3F4F6 (gray-50)

Background:       White (#FFFFFF)
Overlay:          Black with 50% opacity (#000000 / 0.5)
```

## Typography

| Element | Font Size | Font Weight | Line Height |
|---------|-----------|------------|------------|
| Modal Title | 16px (base) | 600 (semibold) | 24px |
| Subtitle | 12px (xs) | 400 (normal) | 16px |
| Section Headers | 14px (sm) | 600 (semibold) | 20px |
| Grid Labels | 12px (xs) | 600 (semibold) | 16px |
| Grid Values | 16px (base) | 600 (semibold) | 24px |
| Table Headers | 12px (xs) | 600 (semibold) | 16px |
| Table Values | 14px (sm) | 500 (medium) | 20px |
| Regular Text | 14px (sm) | 400 (normal) | 20px |
| Button Text | 14px (sm) | 500 (medium) | 20px |
| Badge Text | 12px (xs) | 600 (semibold) | 16px |

## Responsive Behavior

- **Mobile** (< 768px):
  - Modal width: Full width with padding (16px)
  - Grid columns: Adapt from 4 to 2 to 1 column layout
  - Font sizes reduce slightly for readability

- **Tablet** (768px - 1024px):
  - Modal width: 90% of viewport
  - Grid columns: 2-4 columns (adjustable)

- **Desktop** (> 1024px):
  - Modal width: 900px (max-w-4xl)
  - Full 4-column grid displayed

## Component Props

```jsx
<SubscriptionDetailsModal
  isOpen={boolean}              // Controls modal visibility
  onClose={function}            // Callback when close button is clicked
  subscription={{
    name: string,              // Company/subscription name
    registrationId: string,    // Registration ID (e.g., "SLD-0012")
    regType: string,           // Subscription type (e.g., "Enterprise Subscription")
    cardAmount: string,        // Amount (e.g., "₹27,488.00")
    cardEnding: string,        // End date (e.g., "13 Dec 2025")
    status: string,            // Status (e.g., "Active / Paid")
    activeUsers: number,       // User count (e.g., 248)
    enabled: string,           // Subscription status (e.g., "Enabled")
    discount: string,          // Discount (e.g., "0%")
    modules: Array<{name: string}>, // Licensed modules list
    invoices: Array<{          // Linked invoices
      id: string,
      date: string,
      total: string,
      balance: string,
      status: string            // "Sent" or "Paid"
    }>
  }}
/>
```

## Default Data

The component includes sensible defaults for the Shri Darshan Jewellers subscription example shown in the Figma design.

## Usage Example

```jsx
import SubscriptionDetailsModal from './SubscriptionDetailsModal';

export default function App() {
  const [isOpen, setIsOpen] = useState(true);

  const mockData = {
    name: "Shri Darshan Jewellers",
    registrationId: "SLD-0012",
    regType: "Enterprise Subscription",
    cardAmount: "₹27,488.00",
    cardEnding: "13 Dec 2025",
    status: "Active / Paid",
    activeUsers: 248,
    enabled: "Enabled",
    discount: "0%",
    modules: [
      { name: "Organization & Branch Management" },
      { name: "Employee Clocking & Anti-Theft" },
      // ... more modules
    ],
    invoices: [
      {
        id: "JSRINV2028-27/2608",
        date: "04 Dec 2028",
        total: "₹22,225.89",
        balance: "₹22,225.89",
        status: "Sent"
      },
      // ... more invoices
    ]
  };

  return (
    <SubscriptionDetailsModal
      isOpen={isOpen}
      onClose={() => setIsOpen(false)}
      subscription={mockData}
    />
  );
}
```

## Browser Compatibility

- Chrome/Chromium: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (12+)
- Edge: ✅ Full support (79+)

## Accessibility Features

- ✅ Semantic HTML structure
- ✅ ARIA labels on interactive elements
- ✅ Keyboard navigable (Tab through elements)
- ✅ Sufficient color contrast ratios
- ✅ Focus indicators visible
- ✅ Proper heading hierarchy

## Files Summary

| File | Purpose |
|------|---------|
| `/src/SubscriptionDetailsModal.jsx` | Main React component (production-ready) |
| `/subscription-modal-test.html` | Standalone HTML test file (pure HTML/CSS/JS) |
| `/src/SubscriptionModalDemo.jsx` | Demo page with mock data |
| `/src/main.jsx` | Main app entry with routing |

## Notes

- The design accurately matches the Figma mockup provided
- All spacing, colors, and typography follow the design specification
- The component is fully responsive
- State management (expandable modules, checkbox states) is built-in
- The modal uses flexbox for layout and proper overflow handling
- Tailwind CSS classes are used for all styling (no custom CSS required)
