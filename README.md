## 🆕 New Feature: InfoBox Component

###  InfoBox Component
A versatile component that displays contextual messages with two modes:

####  **Hint Mode** (`mode="hint"`)
- Displays gentle suggestions/tips
- Used when no goals are added: "You have no goals yet. Start adding some!"

####  **Warning Mode** (`mode="warning"`)
- Displays important warnings with severity levels:
  - **`severity="low"`** - Mild caution
  - **`severity="medium"`** - Moderate warning  
  - **`severity="high"`** - Strong warning (used when 4+ goals are added)

###  Key Features
- **TypeScript Discriminated Unions** for type-safe props
- **Conditional Rendering** based on goals count
- **Dynamic CSS Classes** for different severity levels
- **Clean Separation** of hint vs warning logic

### 🔧 Technical Implementation
```typescript
// Discriminated union type
type HintBoxProp = { mode: "hint"; children: ReactNode };
type WarningBoxProps = { mode: "warning"; severity: "low" | "medium" | "high"; children: ReactNode };
type InfoBoxProp = HintBoxProp | WarningBoxProps;

// Usage in CourseGoalList:
if (goals.length === 0) {
    return <InfoBox mode="hint">No goals message</InfoBox>;
}
if (goals.length >= 4) {
    return <InfoBox mode="warning" severity="high">Warning message</InfoBox>;
}
