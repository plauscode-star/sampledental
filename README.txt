SAMPLE DENTAL CARE WEBSITE – CLEAN URL / PRODUCTION-READINESS PACKAGE

Pages: home (/), services (/services), clinic (/clinic), reviews (/reviews), FAQs (/faq), contact (/contact), booking (/book), privacy (/privacy), terms (/terms).
Assets: style.css, app.js, sitemap.xml, robots.txt.

BOOKING BEHAVIOR
The appointment form validates required fields and prepares a WhatsApp message to +91 00000 00000 containing name, phone, optional email, preferred treatment, date, time and optional message. The visitor must send the message in WhatsApp. The website does not store appointments and does not confirm a booking. This is a static front-end demo; it does not include a database or server-side booking backend. A production booking system requires clinic-approved backend credentials and deployment configuration (for example Supabase), plus server-side validation, secure storage and access controls.

BEFORE PUBLIC LAUNCH
- Confirm that all listed treatments are actually offered.
- Replace generic stock imagery with clinic-approved photographs where possible.
- Confirm doctor names, qualifications and credentials before adding profiles.
- Obtain permission and verify exact wording for patient reviews.
- Approve privacy and terms content with the clinic.
- Add the final deployed domain to sitemap.xml and robots.txt; configure canonical URLs and social preview image.
- Confirm WhatsApp number, telephone, address and opening hours.
- Set up HTTPS hosting and test on the final domain.

No doctor credentials, awards, medical certifications, pricing or new testimonials have been invented.

CLEAN URL DEPLOYMENT
- Internal page links use clean paths without .html.
- vercel.json enables Vercel clean URLs. Deploy the contents of this folder as the project root.
- On other static hosts, configure equivalent clean-URL routing or use the original .html filenames.
