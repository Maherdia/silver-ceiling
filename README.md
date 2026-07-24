## Start here

1. Run `npm install`.
2. Edit `src/data/siteConfig.js` for company identity, branding, contact details, SEO, hero, about text, and homepage messaging.
3. Edit `src/data/products.js` for product and solution categories.
4. Edit `src/data/projects.js` for projects.
5. Edit `src/data/certificates.js` for certificates.
6. Replace files in `src/assets/logos`, `src/assets/images`, and `src/assets/products`.
7. Connect the quote form in `src/pages/Contact/Contact.jsx` to a secure serverless endpoint or form provider.
8. Run `npm run build` before deployment.

Recommended customization per company:
- company logo and colors
- hero and section photography
- service categories and wording
- projects and certifications
- domain email recipient
- metadata and favicon
- at least some layout/section-order differences so the sites feel related but not cloned

## Quote form security

Never put SMTP passwords or domain-email credentials in React code. Use environment variables in a serverless function (Vercel/Netlify/Cloudflare/AWS) or a trusted form service.
