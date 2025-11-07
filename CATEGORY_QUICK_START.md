# Category Feature - Quick Start

## ✅ Category Feature is Live!

Items can now belong to categories. Here's how to use it:

## Quick Steps

### 1. Create a Category

**In the React App:**
1. Look for "Categories" section above the item form
2. Click "+ Add Category"
3. Enter a name (e.g., "Electronics", "Food", "Books")
4. Click "Create"

**Or via API:**
```bash
curl -X POST http://localhost:5000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"name": "Electronics"}'
```

### 2. Assign Category to Item

**In the React App:**
1. When creating or editing an item
2. Use the "Category" dropdown
3. Select a category (or leave as "No Category")
4. Save the item

**Or via API:**
```bash
curl -X POST http://localhost:5000/api/items \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Laptop",
    "categoryId": "YOUR_CATEGORY_ID"
  }'
```

### 3. View Categories

- Categories appear in the "Categories" section
- Items show their category in the item card (green badge)
- Category name is displayed with 📁 icon

## Features

✅ Create categories
✅ Edit category names
✅ Delete categories (only if not in use)
✅ Assign categories to items
✅ View category on item cards
✅ Category dropdown in item form

## API Endpoints

- `GET /api/categories` - Get all
- `POST /api/categories` - Create
- `PUT /api/categories/:id` - Update
- `DELETE /api/categories/:id` - Delete

See `API_DOCUMENTATION.md` for complete details.

## Example Workflow

1. Create category "Electronics"
2. Create item "Laptop" with category "Electronics"
3. Create item "Phone" with category "Electronics"
4. View items - both show "📁 Category: Electronics"
5. Edit item to change category
6. Delete category (only if no items use it)

**That's it! Categories are working! 🎉**

