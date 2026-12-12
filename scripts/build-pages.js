const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'public');
const BASE_URL = 'https://qrforge-app.github.io/studio';

const PAGES = [
  {
    slug: 'wifi-qr-generator',
    defaultType: 'wifi',
    defaultView: 'studio',
    title: 'Free WiFi QR Code Generator (No Password Typing) — QrForge Studio',
    description:
      'Generate a private, permanent WiFi QR code for WPA, WPA2, WPA3, or open networks 100% in your browser. Your WiFi password never leaves your device. Export SVG, 4096px PNG, or PDF.',
    h1: 'Free WiFi QR Code Generator — Private & Browser-Only',
    subtitle:
      'Let guests, customers, or coworkers join your WiFi in one scan without typing passwords. Your SSID and password stay 100% on your device.',
    sectionHeading: 'How QrForge Studio WiFi QR Codes Work',
    sectionIntro:
      'QrForge Studio encodes your network name (SSID), encryption type (WPA/WPA2/WPA3, WEP, or open), and password into a standard <code>WIFI:</code> payload directly in your browser. Nothing is uploaded to any server.',
    tipsHeading: 'Best Practices for Printable WiFi QR Signs',
    tips: [
      '<strong>Use High Contrast:</strong> Keep dark foreground modules on a light background so older phone cameras scan reliably.',
      '<strong>Add a Frame &amp; CTA:</strong> Pick Bottom Banner or Polaroid Card and change the CTA text to <em>SCAN FOR WIFI</em>.',
      '<strong>Export Vector SVG or PDF:</strong> Print-ready SVG and PDF stay razor-sharp at any desk tent or poster size.',
    ],
    faqs: [
      {
        q: 'Are my WiFi SSID and password sent to a server?',
        a: 'No. QrForge Studio runs the QR encoding 100% locally in your browser, so your WiFi credentials never leave your device.',
      },
      {
        q: 'Does this WiFi QR code work on both iPhone and Android?',
        a: 'Yes. Both iOS Camera and Android Camera natively recognize standard WIFI: QR codes and prompt the user to join the network.',
      },
      {
        q: 'Do WiFi QR codes expire?',
        a: 'Never. As long as your WiFi network name and password remain the same, the static QR code works forever.',
      },
    ],
  },
  {
    slug: 'upi-qr-generator',
    defaultType: 'upi',
    defaultView: 'studio',
    title: 'Free UPI QR Code Generator with Custom Logo — QrForge Studio',
    description:
      'Create custom static Indian UPI payment QR codes (upi://pay) with your VPA, payee name, fixed amount, and brand logo 100% in your browser. Export SVG, 4096px PNG, JPG, or PDF.',
    h1: 'Free UPI Payment QR Code Generator — Custom Logo & Print-Ready',
    subtitle:
      'Generate permanent NPCI-compatible UPI payment QR codes with optional fixed INR amounts, invoice notes, and your shop logo—processed 100% in your browser.',
    sectionHeading: 'Why Use QrForge Studio for UPI QR Codes?',
    sectionIntro:
      'Standard payment app stickers cannot match your brand or embed invoice notes. QrForge Studio builds clean <code>upi://pay</code> QR codes compatible with Google Pay, PhonePe, Paytm, BHIM, and bank apps without sending your VPA details to a third-party server.',
    tipsHeading: 'UPI QR Printing Tips',
    tips: [
      '<strong>Keep Error Correction at H (30%):</strong> Essential when placing your store logo in the center of a UPI QR code.',
      '<strong>Check Contrast Before Printing:</strong> Watch the live WCAG badge—aim for Good or Excellent contrast for glossy counter standees.',
      '<strong>Leave Amount Blank for Open Payments:</strong> Fill Amount only for fixed-price items or invoices.',
    ],
    faqs: [
      {
        q: 'Which apps can scan QrForge Studio UPI QR codes?',
        a: 'Any standard UPI app in India—including Google Pay, PhonePe, Paytm, BHIM, and Amazon Pay—supports standard upi://pay QR codes.',
      },
      {
        q: 'Does QrForge Studio charge fees or sit between payments?',
        a: 'No. QrForge Studio encodes your UPI ID (VPA) directly into the QR code; payments go straight to your bank account with zero middleman.',
      },
      {
        q: 'Can I add my business logo to my UPI QR code?',
        a: 'Yes. Upload an SVG, PNG, or JPG logo, choose its position and size, and verify scannability with the live contrast checker.',
      },
    ],
  },
  {
    slug: 'vcard-qr-generator',
    defaultType: 'vcard',
    defaultView: 'studio',
    title: 'Free vCard QR Code Generator for Business Cards — QrForge Studio',
    description:
      'Create permanent vCard 3.0 digital business card QR codes with name, job title, company, phone, email, and website in your browser. Export crisp vector SVG or PDF.',
    h1: 'Free vCard QR Code Generator — Permanent Digital Business Cards',
    subtitle:
      'Encode your contact card (vCard 3.0) directly into a crisp vector QR code—no subscription, no app required, and zero contact data sent to external servers.',
    sectionHeading: 'Static vCard QR vs. Subscription Link Cards',
    sectionIntro:
      'Many QR generators wrap your contact card behind a paid redirect link that breaks when you cancel. QrForge Studio encodes a true <code>VCARD</code> 3.0 payload directly inside the QR matrix so scanning saves directly to iOS and Android Contacts offline.',
    tipsHeading: 'Business Card Design Tips',
    tips: [
      '<strong>Export Vector SVG or PDF:</strong> Printers prefer vector SVG or PDF so tiny 20mm business card QR codes stay sharp.',
      '<strong>Keep Fields Concise:</strong> Shorter vCard payloads create simpler QR grids that scan faster at small print sizes.',
      '<strong>Test with Phone Mockup:</strong> Preview contrast and frame styling before sending files to print.',
    ],
    faqs: [
      {
        q: 'Does a vCard QR code work offline without internet?',
        a: 'Yes. Because all contact fields (name, phone, email, company, website) are stored inside the QR pattern itself, phones can read and save the contact offline.',
      },
      {
        q: 'Will my vCard QR code stop working if I do not pay a monthly fee?',
        a: 'No. QrForge Studio vCard QR codes are permanent static codes with zero subscription or expiry.',
      },
      {
        q: 'What file format should I send to a print shop for business cards?',
        a: 'Export SVG or PDF for vector sharpness, or choose 2048 px / 4096 px PNG.',
      },
    ],
  },
  {
    slug: 'batch-qr-generator',
    defaultType: 'url',
    defaultView: 'batch',
    title: 'Free Batch QR Code Generator (Bulk Client-Side Export) — QrForge Studio',
    description:
      'Generate dozens of custom-styled QR codes at once from Label, URL lists directly in your browser. Apply your Studio colors, logo, and frames across every code for free.',
    h1: 'Free Batch QR Code Generator — Bulk Creation in Your Browser',
    subtitle:
      'Paste a list of labels and URLs to generate consistent, branded QR codes in bulk—using your custom Studio shapes, colors, logo, and CTA frame.',
    sectionHeading: 'How Bulk QR Generation Works in QrForge Studio',
    sectionIntro:
      'Configure your colors, dot style, corner eyes, logo, and frame once in the Studio tab, then switch to <strong>Batch Generator</strong> and paste one <code>Label, URL</code> entry per line. Every QR code renders locally in milliseconds.',
    tipsHeading: 'Common Batch QR Workflows',
    tips: [
      '<strong>Event Badges &amp; Table Tents:</strong> Generate labeled codes for tables, booths, or conference rooms in one pass.',
      '<strong>Product Packaging &amp; SKUs:</strong> Create consistent branded QR codes for manuals, warranty pages, or retail tags.',
      '<strong>Preserve Privacy:</strong> Internal URLs and pre-launch links stay strictly inside your browser.',
    ],
    faqs: [
      {
        q: 'Is there a paywall or limit on batch QR generation?',
        a: 'No. Batch generation runs locally in your browser with no account, watermark, or per-code pricing.',
      },
      {
        q: 'Can I apply my logo and brand colors to every batch QR code?',
        a: 'Yes. The Batch Generator automatically inherits the current dot style, colors, uploaded logo, and frame settings from the Studio tab.',
      },
      {
        q: 'What format should each input line use?',
        a: 'Enter one item per line as Label, https://example.com (or just a plain URL/text if you do not need a custom label).',
      },
    ],
  },
];

function escapeJsonLd(obj) {
  return JSON.stringify(obj, null, 2)
    .split('\n')
    .map((line, i) => (i === 0 ? line : '    ' + line))
    .join('\n');
}

function buildFaqSchema(faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}

function buildAppSchema(page, pageUrl) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `QrForge Studio — ${page.h1.split('—')[0].trim()}`,
    alternateName: 'QrForge',
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any (Web Browser)',
    url: pageUrl,
    image: `${BASE_URL}/og-image.png`,
    isAccessibleForFree: true,
    description: page.description,
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

function buildPageHtml(template, page) {
  const pageUrl = `${BASE_URL}/${page.slug}/`;
  let html = template;

  // Head metadata replacements
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${page.title}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*" \/>/,
    `<meta name="description" content="${page.description}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*" \/>/,
    `<link rel="canonical" href="${pageUrl}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*" \/>/,
    `<meta property="og:title" content="${page.title}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*" \/>/,
    `<meta property="og:description" content="${page.description}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*" \/>/,
    `<meta property="og:url" content="${pageUrl}" />`
  );
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*" \/>/,
    `<meta name="twitter:title" content="${page.title}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*" \/>/,
    `<meta name="twitter:description" content="${page.description}" />`
  );

  // Replace JSON-LD scripts
  const schemas = [
    `<script type="application/ld+json">\n    ${escapeJsonLd(buildAppSchema(page, pageUrl))}\n  </script>`,
    `<script type="application/ld+json">\n    ${escapeJsonLd(buildFaqSchema(page.faqs))}\n  </script>`,
  ].join('\n  ');
  html = html.replace(
    /<script type="application\/ld\+json">[\s\S]*?<\/script>\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/,
    schemas
  );

  // Rewrite relative asset paths for 1-level nested subdirectory
  html = html
    .replace('href="favicon.svg"', 'href="../favicon.svg"')
    .replace('href="icon-192.png"', 'href="../icon-192.png"')
    .replace('href="apple-touch-icon.png"', 'href="../apple-touch-icon.png"')
    .replace('href="styles.css"', 'href="../styles.css"')
    .replace('src="qrClient.js"', 'src="../qrClient.js"')
    .replace('src="app.js"', 'src="../app.js"');

  // Set default body attributes
  html = html.replace(
    /<body data-default-type="[^"]*" data-default-view="[^"]*">/,
    `<body data-default-type="${page.defaultType}" data-default-view="${page.defaultView}">`
  );

  // Hero strip h1 & subtitle
  html = html.replace(
    /<h1>[\s\S]*?<\/h1>\s*<p class="hero-sub">[\s\S]*?<\/p>/,
    `<h1>${page.h1}</h1>\n        <p class="hero-sub">${page.subtitle}</p>`
  );

  // Build dedicated SEO & FAQ section + tool navigation
  const toolLinks = [
    { href: '../', label: 'All-in-One QR Studio', active: false },
    ...PAGES.map((p) => ({
      href: p.slug === page.slug ? './' : `../${p.slug}/`,
      label:
        p.slug === 'wifi-qr-generator'
          ? 'WiFi QR Generator'
          : p.slug === 'upi-qr-generator'
            ? 'UPI Payment QR Generator'
            : p.slug === 'vcard-qr-generator'
              ? 'vCard Contact QR Generator'
              : 'Batch QR Generator',
      active: p.slug === page.slug,
    })),
  ]
    .map(
      (link) =>
        `        <a class="tool-link${link.active ? ' active' : ''}" href="${link.href}">${link.label}</a>`
    )
    .join('\n');

  const proseSection = `    <!-- SEO & FAQ SECTION -->
    <section class="panel prose" aria-label="${page.sectionHeading}" style="margin-top: 1.5rem;">
      <h2>${page.sectionHeading}</h2>
      <p>
        ${page.sectionIntro}
      </p>
      <div class="grid-2">
        <div>
          <h3>${page.tipsHeading}</h3>
          <ul>
${page.tips.map((t) => `            <li>${t}</li>`).join('\n')}
          </ul>
        </div>
        <div>
          <h3>Frequently Asked Questions</h3>
          <ul>
${page.faqs.map((f) => `            <li><strong>${f.q}</strong> ${f.a}</li>`).join('\n')}
          </ul>
        </div>
      </div>
      <nav class="tool-links" aria-label="Dedicated QrForge Studio Generators">
${toolLinks}
        <a class="tool-link" href="https://github.com/qrforge-app/studio" target="_blank" rel="noopener noreferrer">GitHub &amp; Self-Hosting ↗</a>
      </nav>
    </section>`;

  html = html.replace(
    /    <!-- SEO & FAQ SECTION -->[\s\S]*?<\/section>/,
    proseSection
  );

  return html;
}

function buildSitemap() {
  const urls = [
    `${BASE_URL}/`,
    ...PAGES.map((p) => `${BASE_URL}/${p.slug}/`),
  ];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (loc, idx) => `  <url>
    <loc>${loc}</loc>
    <changefreq>weekly</changefreq>
    <priority>${idx === 0 ? '1.0' : '0.9'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;
}

function main() {
  const template = fs.readFileSync(path.join(PUBLIC_DIR, 'index.html'), 'utf8');

  for (const page of PAGES) {
    const outDir = path.join(PUBLIC_DIR, page.slug);
    fs.mkdirSync(outDir, { recursive: true });
    const outFile = path.join(outDir, 'index.html');
    fs.writeFileSync(outFile, buildPageHtml(template, page), 'utf8');
    console.log(`Generated ${path.relative(ROOT, outFile)}`);
  }

  const sitemapPath = path.join(PUBLIC_DIR, 'sitemap.xml');
  fs.writeFileSync(sitemapPath, buildSitemap(), 'utf8');
  console.log(`Updated ${path.relative(ROOT, sitemapPath)}`);
}

main();
