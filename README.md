# 📱 Christoffel's Menu Management App – Final POE (Part 3)

**Module:** MAST5112  
**Assignment:** Mobile App Scripting – Part 3: Portfolio of Evidence  
**Student Name:** Asibonge Sosibo 
**Student Number:** ST10471478
---

## 🔧 Change Log (from Part 2 → Part 3)

| Change | Description | Reason |
|--------|--------------|--------|
| Added separate screen for adding menu items | Created `AddMenuScreen.tsx` to replace home screen input | Improves UX and code structure |
| Added “Remove item” functionality | Implemented delete button on `AddMenuScreen` | Allows chef to manage menu dynamically |
| Added average price per course | Used a `for...of` loop to calculate average prices displayed on `HomeScreen` | Meets new feature requirement |
| Added guest filter screen | Created `FilterScreen.tsx` with dropdown filter | Allows guests to view only selected course items |
| Refactored code | Split app into components: `HomeScreen`, `AddMenuScreen`, `FilterScreen` | Reduces complexity and improves readability |
| Updated styling | Improved layout, consistent colors and fonts across screens | Enhances user experience |

---

## 💻 New Features Implemented

### 1. Average Price Calculation
Average price is calculated dynamically per course using a **for...of loop**.

```tsx
const courseAverages: Record<string, number> = {};
for (const course of ['Starters', 'Mains', 'Desserts']) {
  const items = menuItems.filter(item => item.course === course);
  const total = items.reduce((sum, item) => sum + item.price, 0);
  courseAverages[course] = (items.length ? total / items.length : 0);
}
