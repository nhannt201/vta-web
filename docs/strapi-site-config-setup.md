# Setting up Site Configuration in Strapi

This guide explains how to create and manage a "Site Configuration" single type in Strapi to control site-wide settings including robots.txt content and SEO metadata using a nested JSON structure.

## What is a Single Type?

In Strapi, a Single Type is used for content that has only one instance, such as:
- Homepage settings
- Global settings
- Site configuration
- Contact information

Unlike Collection Types (which can have multiple entries), Single Types represent content that exists only once.

## Benefits of JSON Structure for SEO Configuration

We're using a nested JSON structure for the SEO configuration for several reasons:
1. **Organized Data**: All SEO-related fields are grouped in a single JSON object
2. **Flexibility**: Easy to add new SEO parameters without changing the database schema
3. **Simpler API**: Fetch all SEO data in a single request
4. **Better Versioning**: The entire SEO configuration is updated as a single unit
5. **Simplified Updates**: Update multiple SEO fields in a single operation

## Creating the Site Configuration Single Type

1. **Access the Strapi Admin Panel**
   - Log in to your Strapi admin panel

2. **Navigate to Content-Type Builder**
   - Click on "Content-Type Builder" in the sidebar

3. **Create a New Single Type**
   - Click "Create new single type"
   - Name: `Site Configuration`
   - Display name: `Site Configuration`
   - API ID: `site-config` (this should be automatically generated)
   - Click "Continue"

4. **Add Fields**
   - Add a Text field:
     - Name: `Robots`
     - Type: Long text
     - Description: "Content for robots.txt file to control search engine crawlers"
     - Select "Rich text" as the field type (to allow line breaks)
   
   - Add a JSON field:
     - Name: `SEO Config`
     - Type: JSON
     - Description: "SEO configuration for the site"

   - Add a JSON field:
     - Name: `Contact Config`
     - Type: JSON
     - Description: "Contact information configuration for the site"

5. **Save the Content Type**
   - Click "Save" to create the Single Type

## SEO Config JSON Structure

The SEO Config JSON field should contain the following structure:

```json
{
  "siteName": "VietNam Tickets",
  "siteTitle": "VietNam Tickets - Đặt vé máy bay, tour và khách sạn",
  "siteDescription": "Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam.",
  "siteKeywords": "đặt vé máy bay, đặt phòng khách sạn, tour du lịch, vietnam tickets, vé máy bay giá rẻ",
  "siteUrl": "https://vietnamtickets.com",
  "siteAuthor": "VietNam Tickets Team",
  "siteLocale": "vi-VN",
  "socialImage": {
    "url": "/images/vietnam-tickets-logo.png",
    "width": 1200,
    "height": 630,
    "alt": "VietNam Tickets - Đặt vé máy bay, tour và khách sạn"
  },
  "openGraph": {
    "type": "website",
    "locale": "vi_VN",
    "site_name": "VietNam Tickets"
  },  "twitter": {
    "handle": "@vietnamtickets",
    "site": "@vietnamtickets",
    "cardType": "summary_large_image"
  }
}
```

## Setting Permissions

1. **Navigate to Settings → Roles**
   - Click on the "Public" role

2. **Configure Permissions for site-config**
   - In the "Permissions" tab, find "site-config"
   - Enable the "find" permission for public access to allow the robots.txt route to access this data
   - Save your changes

3. **Configure Permissions for Admin**
   - Click on "Admin" role
   - Enable all permissions (find, update, create, delete) for site-config
   - Save your changes

## Automatic Setup Script

You can use the provided script to automatically set up the site configuration:

```bash
# Run the script from the project root
node scripts/populate-site-config.js
```

This script requires:
1. A running Strapi instance
2. `STRAPI_URL` and `STRAPI_ADMIN_TOKEN` environment variables set in your `.env` file

## Using the Site Configuration in Next.js

The site configuration is used in two primary ways:

1. **In the layout.tsx file** - To provide SEO metadata for the entire site
2. **In the admin panel** - To allow administrators to update the site's SEO settings

The SEO data is fetched from Strapi and used to populate:

- Page titles and descriptions
- OpenGraph tags for social sharing
- Twitter cards
- Meta keywords
- Robots.txt content

These settings will improve search engine optimization and social media sharing for the website.

## Adding Content

1. **Navigate to Content Manager**
   - Find "Site Configuration" in the sidebar

2. **Add Initial Content**
   - For the Robots field, add a default robots.txt content:
     ```
     User-agent: *
     Allow: /
     Disallow: /admin
     Sitemap: https://vietnamtickets.com/sitemap.xml
     ```
   
   - For the SEO Config field, add a JSON structure like this:
     ```json
     {
       "siteName": "VietNam Tickets",
       "siteTitle": "VietNam Tickets - Đặt vé máy bay, tour và khách sạn",
       "siteDescription": "Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam.",
       "siteKeywords": "đặt vé máy bay, đặt phòng khách sạn, tour du lịch, vietnam tickets, vé máy bay giá rẻ",
       "siteUrl": "https://vietnamtickets.com",
       "siteAuthor": "VietNam Tickets Team",
       "siteLocale": "vi_VN",
       "socialImage": {
         "url": "https://vietnamtickets.com/images/social-share.jpg",
         "width": 1200,
         "height": 630,
         "alt": "VietNam Tickets - Đặt vé máy bay, tour và khách sạn"
       },
       "openGraph": {
         "type": "website",
         "locale": "vi_VN",
         "site_name": "VietNam Tickets"
       },
       "twitter": {
         "handle": "@vietnamtickets",
         "site": "@vietnamtickets",
         "cardType": "summary_large_image"
       }
     }
     ```

   - For the Contact Config field, add a JSON structure like this:
     ```json
     {
       "branches": [
         {
           "id": 1,
           "name": "Trụ sở chính Hà Nội",
           "address": "123 Đường Lê Lợi, Q. Hoàn Kiếm, Hà Nội",
           "phone": "+84 123 456 789",
           "email": "hanoi@vietnamtickets.vn",
           "hours": "8:00 - 17:30 (T2-T6), 8:00 - 12:00 (T7)",
           "image": "https://example.com/images/hanoi-office.jpg",
           "mapUrl": "https://goo.gl/maps/abcdefg"
         },
         {
           "id": 2,
           "name": "Chi nhánh TP. Hồ Chí Minh",
           "address": "456 Đường Nguyễn Huệ, Q.1, TP. Hồ Chí Minh",
           "phone": "+84 987 654 321",
           "email": "hcm@vietnamtickets.vn",
           "hours": "8:00 - 17:30 (T2-T6), 8:00 - 12:00 (T7)",
           "image": "https://example.com/images/hcm-office.jpg",
           "mapUrl": "https://goo.gl/maps/hijklmn"
         }
       ],
       "faqItems": [
         {
           "question": "Làm thế nào để hủy vé đã đặt?",
           "answer": "Để hủy vé, vui lòng truy cập trang 'Đặt chỗ của tôi', chọn đặt chỗ bạn muốn hủy và làm theo hướng dẫn. Hoặc liên hệ với chúng tôi qua số điện thoại hỗ trợ."
         },
         {
           "question": "Thời gian hoàn tiền mất bao lâu?",
           "answer": "Việc hoàn tiền thường mất từ 5-10 ngày làm việc tùy thuộc vào chính sách của hãng vận chuyển và phương thức thanh toán ban đầu của bạn."
         },
         {
           "question": "Tôi có thể thay đổi tên hành khách sau khi đặt vé không?",
           "answer": "Việc thay đổi tên hành khách phụ thuộc vào chính sách của từng hãng vận chuyển. Vui lòng liên hệ với đội ngũ hỗ trợ của chúng tôi để được hướng dẫn cụ thể."
         }
       ],
       "messengerUrl": "https://m.me/VietnamTicketsGlobal/",
       "supportEmail": "support@vietnamtickets.vn",
       "mainPhone": "+84 123 456 789"
     }
     ```

3. **Save and Publish**
   - Click "Save" to save your changes
   - Click "Publish" to make the content available

## API Structure

The Site Configuration will be available via the Strapi API at:
- `/api/site-config`

When queried, it will return data in this format (using Strapi v5 API):
```json
{
  "data": {
    "id": 1,
    "robots": "User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: https://vietnamtickets.com/sitemap.xml",
    "seoConfig": {      "siteName": "VietNam Tickets",
      "siteTitle": "VietNam Tickets - Đặt vé máy bay, tour và khách sạn",
      "siteDescription": "Hệ thống đặt vé máy bay, khách sạn và tour du lịch hàng đầu Việt Nam.",
      "siteKeywords": "đặt vé máy bay, đặt phòng khách sạn, tour du lịch, vietnam tickets, vé máy bay giá rẻ",
      "siteUrl": "https://vietnamtickets.com",
      "siteAuthor": "VietNam Tickets Team",
      "siteLocale": "vi_VN",
      "socialImage": {
        "url": "https://vietnamtickets.com/images/social-share.jpg",
        "width": 1200,
        "height": 630,
        "alt": "VietNam Tickets - Đặt vé máy bay, tour và khách sạn"
      }
    },
    "contactConfig": {
      "branches": [
        {
          "id": 1,
          "name": "Trụ sở chính Hà Nội",
          "address": "123 Đường Lê Lợi, Q. Hoàn Kiếm, Hà Nội",
          "phone": "+84 123 456 789",
          "email": "hanoi@vietnamtickets.vn",
          "hours": "8:00 - 17:30 (T2-T6), 8:00 - 12:00 (T7)",
          "image": "https://example.com/images/hanoi-office.jpg",
          "mapUrl": "https://goo.gl/maps/abcdefg"
        }
      ],
      "faqItems": [
        {
          "question": "Làm thế nào để hủy vé đã đặt?",
          "answer": "Để hủy vé, vui lòng truy cập trang 'Đặt chỗ của tôi', chọn đặt chỗ bạn muốn hủy và làm theo hướng dẫn."
        }
      ],
      "messengerUrl": "https://m.me/VietnamTicketsGlobal/",
      "supportEmail": "support@vietnamtickets.vn",
      "mainPhone": "+84 123 456 789"
    },
    "createdAt": "2023-04-29T12:00:00.000Z",
    "updatedAt": "2023-04-29T12:00:00.000Z",
    "publishedAt": "2023-04-29T12:00:00.000Z"
  },
  "meta": {}
}
```

## Integration with Next.js Application

The Next.js application will:
1. Provide a dedicated admin UI for editing this configuration
2. Serve the robots.txt content via a route handler
3. Only allow admin users to modify the configuration
4. Load SEO configuration on the server and use it for metadata
5. Display contact information from the Contact Config in the ContactSection component
6. Show FAQ items in a modal when users click on "Xem câu hỏi thường gặp"

## Benefits of JSON Structure

Using a JSON structure for SEO configuration provides several benefits:
1. **Flexibility**: Easy to add or modify fields without changing database schema
2. **Organization**: Related settings are kept together in a logical structure
3. **Versioning**: Easier to track changes when the entire configuration is updated together
4. **Performance**: Single API call to retrieve all related settings

This setup ensures a flexible, maintainable way to manage site-wide configuration.
