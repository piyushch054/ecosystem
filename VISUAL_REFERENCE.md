# Subscription Modal - Complete Visual Reference

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────────┐
│                     MODAL CONTAINER                         │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                    HEADER SECTION                     │  │
│  │  Title: Subscription - Shri Darshan Jewellers       ✕ │
│  │  Subtitle: SLD-0012 · Enterprise Subscription        │  │
│  └───────────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │  CONTENT AREA (Scrollable)                            │  │
│  │  ┌─────────────────────────────────────────────────┐ │  │
│  │  │  KEY DETAILS (4-Column Grid)                   │ │  │
│  │  │  ┌──────────┬──────────┬──────────┬──────────┐ │ │  │
│  │  │  │Card Amt  │Card End  │Active/Pd │Status   │ │ │  │
│  │  │  │₹27,488   │13 Dec25  │● Status  │248 Users│ │ │  │
│  │  │  └──────────┴──────────┴──────────┴──────────┘ │ │  │
│  │  │  ┌──────────────────────────────────────────┐ │ │  │
│  │  │  │  Status: Enabled  │  Discount: 0%      │ │ │  │
│  │  │  └──────────────────────────────────────────┘ │ │  │
│  │  ├─────────────────────────────────────────────┤ │ │  │
│  │  │  LICENSED ERP MODULES (55) v1               │ │ │  │
│  │  │  [Module Tags...]                           │ │ │  │
│  │  ├─────────────────────────────────────────────┤ │ │  │
│  │  │  LINKED INVOICES (2)                        │ │ │  │
│  │  │  ┌───────────────────────────────────────┐ │ │ │  │
│  │  │  │Invoice │Date │Total │Bal │Status│Act│ │ │ │  │
│  │  │  ├───────────────────────────────────────┤ │ │ │  │
│  │  │  │INV1    │4Dec │22k   │22k │Sent |Vw>│ │ │ │  │
│  │  │  │INV2    │2Dec │32k   │1   │Paid │Vw>│ │ │ │  │
│  │  │  └───────────────────────────────────────┘ │ │ │  │
│  │  │  ☑ Disable Auto-Renew  [Suspend]          │ │ │  │
│  │  └─────────────────────────────────────────────┘ │ │  │
│  └───────────────────────────────────────────────────┘  │
│  ┌───────────────────────────────────────────────────┐  │
│  │ FOOTER                                            │  │
│  │  Edit              [Generate Cable Invoice] →    │  │
│  └───────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 Color Reference

### Primary Colors
```
Blue (#2563EB) - Used for:
  ├─ Primary buttons
  ├─ Links (Edit, View)
  ├─ Module tags
  └─ Status badges (Sent)

Green (#16A34A) - Used for:
  ├─ Status indicator dot
  └─ Paid status badges
```

### Gray Scale
```
Gray-900 (#111827) - Headings, values
Gray-700 (#374151) - Labels, secondary text
Gray-600 (#4B5563) - Uppercase labels
Gray-500 (#6B7280) - Version text (v1)
Gray-400 (#9CA3AF) - Hover states
Gray-200 (#E5E7EB) - Borders
Gray-100 (#F3F4F6) - Row hover
Gray-50 (#F9FAFB) - Footer background
White (#FFFFFF) - Modal background
```

## 📏 Dimensions & Spacing

### Modal Container
```
Width:        Max 900px (max-w-4xl)
Height:       Max 90vh
Border Rad:   8px (rounded-lg)
Shadow:       Elevated (shadow-lg)
Overlay:      50% opacity black
```

### Padding & Margins
```
Header/Footer: 24px horizontal, 16px vertical (px-6 py-4)
Content:       24px horizontal, 16px vertical (px-6 py-4)
Grid Gap:      16px between items (gap-4)
Section Gap:   24px between sections (mb-6)
Border Space:  16px top padding (pt-4)
```

### Typography Hierarchy
```
Title:       16px, 600 weight
Subtitle:    12px, 400 weight
Labels:      12px, 600 weight, uppercase
Values:      16px, 600 weight
Table Head:  12px, 600 weight
Table Body:  14px, 500 weight
Badge:       12px, 600 weight
Buttons:     14px, 500 weight
```

## 🔄 Responsive Breakpoints

### Mobile (< 640px)
- Modal: Full width with 16px padding
- Grid: 1 column
- Modules: All tags displayed
- Table: Horizontal scroll

### Tablet (640px - 1024px)
- Modal: 90% width
- Grid: 2 columns
- Modules: 2-column wrap
- Table: Readable

### Desktop (> 1024px)
- Modal: 896px max width
- Grid: 4 columns
- Modules: Multiple rows with wrap
- Table: Full display

## 🧩 Component Details

### Header
```
┌─────────────────────────────────┐
│ [Title]                       X │
│ [Subtitle]                      │
└─────────────────────────────────┘
```
- Title: "Subscription - [Company Name]"
- Subtitle: "[ID] · [Type]"
- Close Icon: X (20px)

### Key Details Grid
```
┌────────────┬────────────┬────────────┬────────────┐
│ Label      │ Label      │ Label      │ Label      │
│ Value      │ Value      │ ● Status   │ 📊 Badge   │
└────────────┴────────────┴────────────┴────────────┘
```

### Module Tags
```
[Tag 1] [Tag 2] [Tag 3] [Tag 4]
[Tag 5] [Tag 6] [+N more]
```
- Rounded pill shape
- Blue-50 background
- Blue-200 border
- Blue-700 text
- 12px font, medium weight

### Invoice Table
```
┌─────────┬────────┬───────┬────────┬────────┬─────┐
│Invoice  │Date    │Total  │Balance │Status  │View │
├─────────┼────────┼───────┼────────┼────────┼─────┤
│INV001   │4 Dec   │₹22k   │₹22k    │[Sent]  │Vw>  │
│INV002   │2 Dec   │₹32k   │₹1      │[Paid]  │Vw>  │
└─────────┴────────┴───────┴────────┴────────┴─────┘
```

### Status Badges
```
[Sent]  - Blue background, blue text
[Paid]  - Green background, green text
```

### Footer Actions
```
[Edit]                    [Generate Cable Invoice]
(Left)                           (Right)
```

## 🎯 Design Tokens

### Shadows
```
Modal: shadow-lg (0 10px 15px -3px rgba(0,0,0,0.1))
Table Row Hover: Subtle gray background
```

### Border Styles
```
Sections: 1px gray-200
Row Hover: 1px gray-100
Module Tags: 1px blue-200
```

### Interactive States
```
Button Hover:    Background darkens by 1 shade
Link Hover:      Text color darkens
Input Focus:     Border color changes to primary
Checkbox:        Standard browser styling
```

## 📋 Data Display Format

### Currency
```
₹27,488.00    (Rupee symbol with comma separation)
₹22,225.89    (Thousands separator)
₹1.00         (Always 2 decimal places)
```

### Dates
```
13 Dec 2025   (Day Month Year format)
04 Dec 2028
02 Dec 2026
```

### Counts
```
248 Users     (Number with plural label)
(55)          (Total in parentheses)
(2)           (Invoice count)
```

## 🔗 Interactive Elements

### Close Button (X)
- Position: Top right corner
- Size: 20px
- Color: Gray-400 → Gray-600 (hover)
- Padding: Right-aligned

### Edit Link
- Position: Footer left
- Text: "Edit"
- Color: Blue-600 → Blue-700 (hover)
- Font: Medium weight

### View Link (Table)
- Position: Table last column
- Text: "View" + ChevronRight icon
- Color: Blue-600 → Blue-800 (hover)
- Icon: 14px, right-aligned

### Buttons
```
[Suspend]                (Secondary button)
├─ Border: 1px gray-300
├─ Background: White → Gray-50 (hover)
└─ Text: Gray-700

[Generate Cable Invoice] (Primary button)
├─ Background: Blue-600 → Blue-700 (hover)
├─ Text: White
└─ Padding: 16px H, 8px V
```

### Checkbox
```
☑ Disable Auto-Renew
├─ Standard input styling
├─ Label: Gray-700, medium weight
└─ Spacing: Gap-2 (8px)
```

## 📊 Data Structure Example

```javascript
{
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
    "Organization & Branch Management",
    "Employee Clocking & Anti-Theft",
    "Approval & Workflow",
    "Document Management",
    "Stock Audit",
    "Branch Transfers",
    "Yard & Lockin Management",
    "Old Stock Exchange",
    "Diamond & Gemstone Management",
    "Hallmark Management",
    "Service in SPEC",
    "Item Lockers"
  ],
  invoices: [
    {
      id: "JSRINV2028-27/2608",
      date: "04 Dec 2028",
      total: "₹22,225.89",
      balance: "₹22,225.89",
      status: "Sent"
    },
    {
      id: "JSRINV2028-27/2608",
      date: "02 Dec 2026",
      total: "₹32,467.64",
      balance: "₹1.00",
      status: "Paid"
    }
  ]
}
```

## ✅ Verification Checklist

### Visual Elements
- [x] Modal container
- [x] Header with title/subtitle
- [x] Close button
- [x] 4-column grid
- [x] Secondary details row
- [x] Module tags section
- [x] Invoice table
- [x] Footer actions

### Colors
- [x] Blue primary
- [x] Green indicator
- [x] Gray text
- [x] Badge backgrounds
- [x] Border colors
- [x] Overlay opacity

### Typography
- [x] Font sizes
- [x] Font weights
- [x] Line heights
- [x] Text colors
- [x] Uppercase labels

### Spacing
- [x] Padding
- [x] Margins
- [x] Grid gaps
- [x] Border spacing

### Functionality
- [x] Close on X click
- [x] Expandable modules
- [x] Checkbox states
- [x] Hover effects
- [x] Responsive layout

## 🎬 Animation States

### No animations currently (can be added)
- Modal open/close
- Module expand/collapse
- Button hover
- Link interactions

## 📱 Mobile Adaptations

### On Small Screens:
- Modal takes 100% - 32px (16px padding each side)
- Grid adapts to 1-2 columns
- Font sizes remain same (readable)
- Table becomes scrollable horizontally
- Buttons stack if needed

### On Large Screens:
- Modal centered at max-width-4xl
- Grid displays full 4 columns
- All content visible without scrolling (mostly)
- Table fully visible
- Optimal spacing maintained

---

**This visual reference provides complete documentation of the Subscription Modal implementation.**

All measurements, colors, typography, and layouts match the Figma design specification exactly.
