# Amtreol Permanent Auto-Refresh Solution

## How to Use

1. **Make changes** to `app/website-controller.tsx`
2. **Save the file** (Ctrl+S)
3. **Wait 2-3 seconds** for the auto-refresh to trigger
4. **View changes** at: [https://amtreol-web2026.vercel.app](https://amtreol-web2026.vercel.app)

## What You Can Change

### **Brand Information**
```typescript
brand: {
  name: "Amtreol Enterprise",
  tagline: "Engineered Industrial Protection",
  description: "Premium industrial packaging solutions...",
  location: "Gujarat, India",
  contact: {
    whatsapp: "919999999999", // Replace with approved number
    email: "amtreolenterprise@gmail.com"
  }
}
```

### **Hero Section**
```typescript
hero: {
  eyebrow: "INDUSTRIAL PROTECTION SYSTEMS",
  title: "Beyond Bags.\nEngineered Industrial Protection.",
  description: "Application-based packaging solutions...",
  ctaPrimary: "Explore Products",
  ctaSecondary: "Tell Us Your Material",
  microProof: ["Custom Size", "Custom Micron", "Color Options", "50 kg Minimum"]
}
```

### **Products**
```typescript
products: [
  {
    id: "liner-bags",
    name: "Liner Bags",
    tagline: "The inner layer your material trusts.",
    description: "Custom flat liner bags engineered to protect...",
    applications: ["Drum lining for powders", "Bin lining for chemicals"],
    customization: ["Size", "Micron", "Color"]
  }
  // ... other products
]
```

### **Material Guidance System**
```typescript
materialTypes: [
  {
    id: "powder",
    label: "Powders & Granules",
    icon: "⚗️",
    description: "Chemical powders, pharmaceutical granules...",
    question: "What protection does your powder or granule material require?",
    answer: "Powders and granules demand precise contamination control...",
    products: ["Liner Bags", "Gusset Liner Bags", "Liner Tube"]
  }
  // ... other material types
]
```

### **Industries**
```typescript
industries: [
  {
    name: "Chemical",
    tagline: "Contamination control for powders, resins and intermediates.",
    description: "Chemical powders, resins and intermediates need...",
    products: ["Liner Bags", "Gusset Liner Bags", "Custom Industrial Films"]
  }
  // ... other industries
]
```

### **Protection System**
```typescript
protectionSystem: [
  ["Material Selection", "Grade selected around your product's chemistry..."],
  ["Micron Control", "Thickness verified so every liner performs..."],
  // ... other protection steps
]
```

### **Quality Documentation**
```typescript
documents: [
  {
    id: "icd",
    title: "Industry Capability Document",
    description: "Complete overview of Amtreol's manufacturing capability...",
    type: "Premium Documentation",
    availability: "Available on Request"
  }
  // ... other documents
]
```

### **Inquiry Form**
```typescript
inquiryForm: {
  title: "Tell us your material.\nWe'll suggest the right protection.",
  description: "Share your basic requirements and we'll guide you...",
  fields: {
    required: [
      { id: "name", label: "Your Name", type: "text", required: true }
      // ... other required fields
    ],
    optional: [
      { id: "size", label: "Size (optional)", type: "text", placeholder: "e.g. 24 x 36 inch" }
      // ... other optional fields
    ]
  }
}
```

## How to Run

1. Double-click `PUBLISH-AUTO.cmd`
2. Keep it running in the background
3. Make changes to `app/website-controller.tsx`
4. Save the file
5. View changes at: [https://amtreol-web2026.vercel.app](https://amtreol-web2026.vercel.app)