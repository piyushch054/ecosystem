# Issue Credit Note Modal - Visual Reference & Design Specifications

**Component**: Issue Credit Note Modal Dialog  
**Figma Node**: 234-15911  
**Implementation Status**: ✅ COMPLETE  
**Last Updated**: December 5, 2026

---

## 📐 Modal Dimensions

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│  Desktop View                                                   │
│  - Width: 500px (maximum), 90% responsive                       │
│  - Min Width: 320px (mobile)                                    │
│  - Max Height: 90vh (scrollable)                               │
│  - Centered on screen                                           │
│                                                                 │
│  Padding & Spacing                                              │
│  - Header padding: 20px 24px                                   │
│  - Body padding: 24px                                          │
│  - Footer padding: 20px 24px                                   │
│  - Form group margin: 20px                                      │
│  - Column gap: 16px (two-column layout)                        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Color Palette

### Primary Colors
```
Primary Blue:         #0969DA
  - Used for: Primary button, active states
  - Hover: #0860CA (darker blue)
  - Light variant: #F0F7FF (button hover background)

Secondary Gray:       #6B7280
  - Used for: Close button, secondary text

Text Color:           #1F2937
  - Used for: Titles, labels, main text

Border Color:         #D1D5DB
  - Used for: Input borders, dividers

Background:
  - Modal: #FFFFFF (white)
  - Footer: #F9FAFB (light gray)
  - Overlay: rgba(0, 0, 0, 0.5) (semi-transparent black)

Error/Validation:     #DC2626 (red, if needed)
```

---

## 📏 Typography

```
Modal Title
  - Font: System font stack
  - Size: 16px
  - Weight: 600
  - Color: #1F2937
  - Line Height: 1.5

Form Labels
  - Font: System font stack
  - Size: 13px
  - Weight: 600
  - Color: #1F2937
  - Margin Bottom: 8px
  - Text Transform: None
  - Letter Spacing: Normal

Form Input Text
  - Font: System font stack
  - Size: 14px
  - Weight: 400
  - Color: #1F2937
  - Line Height: 1.5

Button Text
  - Font: System font stack
  - Size: 14px
  - Weight: 500
  - Color: White (primary) / #0969DA (secondary)

Placeholder Text
  - Font: System font stack
  - Size: 14px
  - Weight: 400
  - Color: #9CA3AF (light gray)
```

---

## 🔘 Button Styles

### Primary Button (Issue Credit Note)
```css
Background:    #0969DA
Color:         #FFFFFF
Padding:       10px 20px
Border:        None
Border Radius: 6px
Font Size:     14px
Font Weight:   500
Cursor:        pointer
Transition:    all 0.2s ease

Hover State:
  Background:  #0860CA (darker)
  Box Shadow:  None

Active State:
  Background:  #0860CA
  Transform:   scale(0.98)
```

### Secondary Button (Cancel)
```css
Background:    #FFFFFF
Color:         #0969DA
Padding:       10px 20px
Border:        1px solid #0969DA
Border Radius: 6px
Font Size:     14px
Font Weight:   500
Cursor:        pointer
Transition:    all 0.2s ease

Hover State:
  Background:  #F0F7FF (light blue)
  Color:       #0969DA
  Border:      1px solid #0969DA

Active State:
  Background:  #E0EBFF
```

---

## 📝 Form Fields Layout

### Full Width Fields (100%)
```
┌───────────────────────────────────────────────────┐
│ Digital Invoice                                   │
│ ┌─────────────────────────────────────────────┐  │
│ │ JSIN/IV/2026-27/2609            [dropdown] │  │
│ └─────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────┐
│ Organization                                      │
│ ┌─────────────────────────────────────────────┐  │
│ │ Shree Ganesh Jewellers         [dropdown]  │  │
│ └─────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────┐
│ Credit Note Date                                  │
│ ┌─────────────────────────────────────────────┐  │
│ │ 12/05/2026                 [date picker]   │  │
│ └─────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────┐
│ Notes                                             │
│ ┌─────────────────────────────────────────────┐  │
│ │ Add any additional notes or comments...     │  │
│ │                                             │  │
│ │                                             │  │
│ └─────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────┘
```

### Two Column Fields (50% each)
```
┌────────────────────────────┬─────────────────────────────┐
│ Credit Amount (₹)          │ Reason                      │
│ ┌──────────────────────┐   │ ┌───────────────────────┐  │
│ │ 0.00        [input] │   │ │ Service adjustments   │  │
│ └──────────────────────┘   │ └───────────────────────┘  │
└────────────────────────────┴─────────────────────────────┘
   50% width + 8px gap         50% width
```

---

## 🔄 Form Field Specifications

### 1. Digital Invoice (Select/Dropdown)
```
Type:          Dropdown/Select
Width:         100%
Default:       JSIN/IV/2026-27/2609 (first option)
Options:
  - JSIN/IV/2026-27/2609
  - JSIN/IV/2026-27/2608
  - JSIN/IV/2026-27/2607
Padding:       10px 12px
Border:        1px solid #D1D5DB
Border Radius: 6px
Font Size:     14px
Required:      Yes

Focus State:
  Border Color: #0969DA
  Box Shadow:   0 0 0 3px rgba(9, 105, 218, 0.1)
```

### 2. Organization (Select/Dropdown)
```
Type:          Dropdown/Select
Width:         100%
Default:       Shree Ganesh Jewellers (pre-selected)
Options:
  - Shree Ganesh Jewellers
  - Shri Darshan Jewellers
  - Rajesh Jewels
Padding:       10px 12px
Border:        1px solid #D1D5DB
Border Radius: 6px
Font Size:     14px
Required:      Yes

Focus State:
  Border Color: #0969DA
  Box Shadow:   0 0 0 3px rgba(9, 105, 218, 0.1)
```

### 3. Credit Amount (₹) (Number Input)
```
Type:          Number
Width:         50% (left column)
Placeholder:   0.00
Min:           0
Step:          0.01
Padding:       10px 12px
Border:        1px solid #D1D5DB
Border Radius: 6px
Font Size:     14px
Required:      Yes
Validation:    Must be > 0

Focus State:
  Border Color: #0969DA
  Box Shadow:   0 0 0 3px rgba(9, 105, 218, 0.1)
```

### 4. Reason (Select/Dropdown)
```
Type:          Dropdown/Select
Width:         50% (right column)
Default:       Service adjustments (pre-selected)
Options:
  - Service adjustments
  - Pricing correction
  - Dispute resolution
  - Returns/Refunds
Padding:       10px 12px
Border:        1px solid #D1D5DB
Border Radius: 6px
Font Size:     14px
Required:      Yes

Focus State:
  Border Color: #0969DA
  Box Shadow:   0 0 0 3px rgba(9, 105, 218, 0.1)
```

### 5. Credit Note Date (Date Input)
```
Type:          Date
Width:         100%
Default:       Today's date (auto-filled)
Format:        YYYY-MM-DD
Display:       MM/DD/YYYY
Padding:       10px 12px
Border:        1px solid #D1D5DB
Border Radius: 6px
Font Size:     14px
Required:      Yes

Focus State:
  Border Color: #0969DA
  Box Shadow:   0 0 0 3px rgba(9, 105, 218, 0.1)

Date Picker:
  Calendar UI shows current month
  User can navigate months/years
  Today's date highlighted
```

### 6. Notes (Textarea)
```
Type:          Textarea
Width:         100%
Rows:          4 (min-height: 80px)
Placeholder:   Add any additional notes or comments...
Padding:       10px 12px
Border:        1px solid #D1D5DB
Border Radius: 6px
Font Size:     14px
Required:      No
Resizable:     Vertical only
Max Height:    None (unlimited)

Focus State:
  Border Color: #0969DA
  Box Shadow:   0 0 0 3px rgba(9, 105, 218, 0.1)
```

---

## ⚙️ Modal Structure

```
Issue Credit Note Modal
│
├── Modal Overlay (rgba(0,0,0,0.5))
│   └── Modal Container (500px max width, centered)
│       │
│       ├── Modal Header
│       │   ├── Title: "Issue Credit Note"
│       │   └── Close Button: ×
│       │
│       ├── Modal Body (Scrollable)
│       │   ├── Form Group 1: Digital Invoice (full width)
│       │   ├── Form Group 2: Organization (full width)
│       │   ├── Form Row (two columns)
│       │   │   ├── Form Group 3a: Credit Amount (50%)
│       │   │   └── Form Group 3b: Reason (50%)
│       │   ├── Form Group 4: Credit Note Date (full width)
│       │   └── Form Group 5: Notes (full width)
│       │
│       └── Modal Footer (Sticky)
│           ├── Cancel Button (Secondary)
│           └── Issue Credit Note Button (Primary)
```

---

## 🎬 Animation Details

### Modal Slide-In Animation
```css
@keyframes slideIn {
  from {
    transform: translateY(-50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}

Animation Properties:
  Duration:      300ms (0.3s)
  Timing:        ease-out
  Fill Mode:     forwards
  Iteration:     1
```

### Modal Overlay Animation
```
Fade In:
  - From: opacity 0
  - To: opacity 1 (0.5)
  - Duration: 300ms
  - Timing: ease-out
```

---

## 🔄 Validation Messages

### Error Scenarios
```
1. Digital Invoice not selected
   Message: "Please fill in all required fields"

2. Organization not selected
   Message: "Please fill in all required fields"

3. Credit Amount empty or zero
   Message: "Credit amount must be greater than 0"

4. Reason not selected
   Message: "Please fill in all required fields"

5. Credit Note Date not selected
   Message: "Please fill in all required fields"
```

### Success Scenario
```
Message Format:
  ✓ Credit Note created successfully!
  Invoice: [selected invoice]
  Amount: ₹[entered amount]
  Reason: [selected reason]

After Success:
  - Modal closes automatically
  - Form resets to defaults
  - User can create another credit note
```

---

## 📱 Responsive Breakpoints

### Desktop (> 768px)
```
Modal Width:   500px (max)
Form Layout:   2-column for Amount/Reason
Padding:       24px
Font Sizes:    As specified above
```

### Tablet (481px - 768px)
```
Modal Width:   95% (responsive)
Form Layout:   2-column (maintained)
Padding:       20px
Font Sizes:    As specified above
```

### Mobile (< 481px)
```
Modal Width:   95%
Form Layout:   Single column (all fields full width)
Padding:       16px
Font Sizes:    As specified above
Input Height:  44px+ (touch-friendly)
Button Height: 44px+ (touch-friendly)
```

---

## ♿ Accessibility Features

```
✓ Proper label associations (<label> + id)
✓ Semantic HTML structure
✓ ARIA labels where needed
✓ Keyboard navigation support
✓ Focus indicators visible
✓ Color not only indicator (icons, text)
✓ Proper contrast ratios
✓ Alt text for icons
✓ Tab order logical
✓ Error messages descriptive
```

---

## 🔐 Validation Rules Summary

| Field | Required | Validation | Error Message |
|-------|----------|-----------|---------------|
| Digital Invoice | Yes | Must be selected | "Please fill in all required fields" |
| Organization | Yes | Must be selected | "Please fill in all required fields" |
| Credit Amount | Yes | Must be > 0 | "Credit amount must be greater than 0" |
| Reason | Yes | Must be selected | "Please fill in all required fields" |
| Credit Note Date | Yes | Must be selected | "Please fill in all required fields" |
| Notes | No | - | - |

---

**Design Specification Complete** ✅
