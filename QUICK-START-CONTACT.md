# 🚀 Contact Form - Quick Start

## ✅ Status: WORKING & SAVING DATA

Your contact form saves every submission to `data/contacts.json`.

---

## Test in 3 Steps

```bash
# Step 1: Test the API
node test-contact.js

# Step 2: View saved contact
node view-contacts.js

# Step 3: Check the file
cat data/contacts.json
```

**Done!** Your contact form is working and saving data.

---

## What You Have

✅ Contact form saves to `data/contacts.json`  
✅ Works with zero configuration  
✅ Email validation  
✅ Admin API included  
✅ Production ready  

---

## Where is Data Saved?

**File:** `data/contacts.json`

**Format:**
```json
[
  {
    "id": "contact_1720437000_abc123",
    "name": "John Doe",
    "email": "john@example.com",
    "message": "Hello!",
    "subject": "Portfolio Contact",
    "status": "unread",
    "createdAt": "2026-07-08T10:30:00.000Z"
  }
]
```

---

## View Your Contacts

### Option 1: Terminal Viewer
```bash
node view-contacts.js
```

### Option 2: Direct File
```bash
cat data/contacts.json
```

### Option 3: Code Editor
```bash
code data/contacts.json
```

---

## Test Contact Form

### Via Script (Quick)
```bash
node test-contact.js
```

### Via Website
1. Go to http://localhost:3000
2. Scroll to "Get In Touch"
3. Fill and submit form
4. Run: `node view-contacts.js`

---

## Console Output

When someone submits, you'll see:

```
📧 New contact form submission:
Name: John Doe
Email: john@example.com
Message: Hello!
✅ Contact saved to file storage: contact_xxx
   Location: data/contacts.json
```

---

## Optional: Add Email Notifications

Edit `.env`:
```env
RESEND_API_KEY=re_xxxxx
ADMIN_EMAIL=derejeayele292@gmail.com
```

Now you'll get email when someone contacts you!

---

## Optional: Add MongoDB Backup

Edit `.env`:
```env
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/portfolio
```

Now contacts save to BOTH file and database!

---

## Admin Access

**View contact count:**
- Login at `/admin/login`
- See message count on dashboard

**API endpoints:**
- GET `/api/admin/contacts` - All contacts
- PATCH `/api/admin/contacts` - Update status
- DELETE `/api/admin/contacts?id=xxx` - Delete

---

## Files You Need to Know

| File | What It Does |
|------|--------------|
| `data/contacts.json` | Your contacts saved here |
| `test-contact.js` | Test the API |
| `view-contacts.js` | View all contacts |
| `app/api/contact/route.ts` | Contact form API |
| `lib/file-storage.ts` | Storage system |

---

## Commands Reference

```bash
# Test API
node test-contact.js

# View contacts
node view-contacts.js

# Check file
cat data/contacts.json

# Count contacts
ls -la data/contacts.json

# Backup contacts
cp data/contacts.json backups/contacts-$(date +%Y%m%d).json
```

---

## Troubleshooting

**Can't see contacts?**
```bash
node view-contacts.js
```

**File not created?**
Submit the form first:
```bash
node test-contact.js
```

**Permission error?**
```bash
chmod 755 data/
```

---

## Documentation

For more details, see:
- **README-CONTACT-FORM.md** - Full usage guide
- **CONTACT-FORM-SETUP.md** - Setup options
- **IMPLEMENTATION-COMPLETE.md** - What was built

---

## Summary

✅ Form works  
✅ Data saves  
✅ No config needed  
✅ Ready to use  

**Test now:** `node test-contact.js`
