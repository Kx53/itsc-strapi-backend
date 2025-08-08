# 🚀 ITSC Astro Strapi CMS

A headless CMS built with Strapi 5 for the ITSC project, featuring articles, authors, categories, and more content types.

## 🗄️ Database

This project uses **MariaDB** as the database. Make sure you have MariaDB installed and running before starting the application.
## ไฟล์ data ชื่อ `seed-data.tar.gz`
## 📦 Installation

This project uses **pnpm** as the package manager.

```bash
# Install dependencies
pnpm install
```

## 🚀 Getting Started

### Development Mode

Start your Strapi application with autoReload enabled:

```bash
pnpm develop
```

### Production Mode

Start your Strapi application with autoReload disabled:

```bash
pnpm start
```

### Build Admin Panel

Build your admin panel:

```bash
pnpm build
```

## 🌱 Seeding Database

You have two options to populate your database with sample data:

### Option 1: Using Seed Script
```bash
# Run the seed script (creates data from scripts/seed.js)
pnpm seed:example
```

### Option 2: Import from Backup File
```bash
# Import from seed-data.tar.gz file
pnpm strapi import --file seed-data.tar.gz
```

Both methods will create sample data including:

- Articles with rich content blocks
- Authors (David Doe, Sarah Baker)
- Categories (news, tech, food, nature, story)
- Global settings
- About page content

## 📤 Data Export

Strapi 5 comes with built-in export functionality. No additional plugins required!

### Basic Export

```bash
# Export all data (encrypted and compressed)
pnpm strapi export
```

### Export with Custom Filename

```bash
# Export with custom name
pnpm strapi export --file my-backup
```

### Export without Encryption (Recommended for easy use)

```bash
# Export without encryption (easier to work with)
pnpm strapi export --no-encrypt --file backup-today
```

### Export without Compression

```bash
# Export without compression
pnpm strapi export --no-compress --file readable-backup
```

### Export Only Content (No Files)

```bash
# Export only database content, exclude uploaded files
pnpm strapi export --only content --file content-only
```

### Export Everything Except Files

```bash
# Export everything except uploaded files
pnpm strapi export --exclude files --file no-files-backup
```

## 📥 Data Import

To import previously exported data:

```bash
# Import data (will prompt for file path)
pnpm strapi import

# Import specific file (example with seed data)
pnpm strapi import --file seed-data.tar.gz
```

## 🏗️ Content Types

This project includes the following content types:

- **Articles**: Blog articles with rich content blocks
- **Authors**: Author profiles with avatars
- **Categories**: Content categorization
- **Posts**: Additional post content type
- **Tags**: Content tagging system
- **Resources**: Resource management
- **Global**: Global site settings
- **About**: About page content

## 🔧 Environment Setup

1. Create a `.env` file based on `.env.example`
2. Configure your MariaDB connection:
   ```env
   DATABASE_CLIENT=mysql
   DATABASE_HOST=localhost
   DATABASE_PORT=3306
   DATABASE_NAME=your_database_name
   DATABASE_USERNAME=your_username
   DATABASE_PASSWORD=your_password
   ```

## ⚙️ Deployment

Strapi gives you many possible deployment options for your project including [Strapi Cloud](https://cloud.strapi.io). Browse the [deployment section of the documentation](https://docs.strapi.io/dev-docs/deployment) to find the best solution for your use case.

```bash
pnpm strapi deploy
```

## 📚 Learn more

- [Resource center](https://strapi.io/resource-center) - Strapi resource center.
- [Strapi documentation](https://docs.strapi.io) - Official Strapi documentation.
- [Strapi tutorials](https://strapi.io/tutorials) - List of tutorials made by the core team and the community.
- [Strapi blog](https://strapi.io/blog) - Official Strapi blog containing articles made by the Strapi team and the community.
- [Changelog](https://strapi.io/changelog) - Find out about the Strapi product updates, new features and general improvements.

Feel free to check out the [Strapi GitHub repository](https://github.com/strapi/strapi). Your feedback and contributions are welcome!

## ✨ Community

- [Discord](https://discord.strapi.io) - Come chat with the Strapi community including the core team.
- [Forum](https://forum.strapi.io/) - Place to discuss, ask questions and find answers, show your Strapi project and get feedback or just talk with other Community members.
- [Awesome Strapi](https://github.com/strapi/awesome-strapi) - A curated list of awesome things related to Strapi.

---

<sub>🤫 Psst! [Strapi is hiring](https://strapi.io/careers).</sub>
