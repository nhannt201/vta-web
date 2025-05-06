# Static Pages Collection Setup Guide

This guide explains how to set up the Static Pages collection in Strapi to work with the frontend implementation.

## Collection Type Definition

In your Strapi admin panel, create a new collection type called "Static Pages" with the API ID `static-pages` and the following fields:

### Basic Fields

1. **Title** (Display name: "Title", API ID: `title`)
   - Type: String
   - Required: Yes
   - Unique: No
   - Validation: Min length: 3

2. **Slug** (Display name: "Slug", API ID: `slug`)
   - Type: String
   - Required: Yes
   - Unique: Yes
   - Validation: Regex pattern: `^[a-z0-9-]+$`

3. **Content** (Display name: "Content", API ID: `content`)
   - Type: Text (Long text)
   - Required: Yes
   - Enable Rich Text Editor: Yes

4. **Thumbnail** (Display name: "Thumbnail", API ID: `thumbnail`)
   - Type: Media
   - Multiple: No
   - Required: No
   - Note: This image is used both as the page thumbnail and for OG image in social sharing

5. **Configuration** (Display name: "Configuration", API ID: `configuration`)
   - Type: JSON
   - Required: No
   - Default value:
   ```json
   {
     "layout": "default",
     "showInNavigation": false,
     "navigationOrder": 0,
     "parentPage": null,
     "customCSS": "",
     "customJS": "",
     "seo": {
       "metaTitle": "",
       "metaDescription": "",
       "metaKeywords": "",
       "ogTitle": "",
       "ogDescription": "",
       "canonicalURL": "",
       "robotsDirectives": ""
     }
   }
   ```

6. **Created By User** (Display name: "Created By User", API ID: `createdByUser`)
   - Type: Relation
   - Target: User
   - Relation type: Many-to-One

7. **Updated By User** (Display name: "Updated By User", API ID: `updatedByUser`)
   - Type: Relation
   - Target: User
   - Relation type: Many-to-One

## Enable Draft & Publish Feature

Make sure to enable the Draft & Publish feature for the Static Pages collection:

1. Go to Content-Type Builder
2. Edit the Static Pages collection type
3. In the advanced settings tab, ensure "Enable draft and publish system" is checked
4. Save your changes

## API Permissions

Ensure the following permissions are set for the Static Pages collection:

1. **Public Role**:
   - Find and FindOne: Allowed (to enable public viewing of published pages)
   - Other operations: Not allowed

2. **Authenticated Role**:
   - Find and FindOne: Allowed
   - Other operations: Not allowed

3. **Editor Role**:
   - All operations: Allowed

4. **Admin Role**:
   - All operations: Allowed

## Usage Notes

- The application uses Strapi's built-in draft/publish system, not a custom isPublished field
- All configuration settings including SEO information are stored in a single JSON field for maximum flexibility
- The thumbnail field serves dual purpose as both page thumbnail and OG image for social sharing
- Only users with 'admin' or 'editor' roles can manage static pages
- Use the `showInNavigation` and `navigationOrder` properties in the configuration to control page display in navigation menus
- Published pages are publicly accessible, while draft pages are only visible to authenticated users with appropriate permissions
- The JSON structure allows for future extensions without requiring schema changes
