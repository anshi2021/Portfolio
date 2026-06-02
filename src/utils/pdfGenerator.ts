import { jsPDF } from 'jspdf';
import { SPECIALIZATIONS, CLIENT_CASE_STUDIES, ESTEEMED_CLIENT_LOGOS, CLIENT_TESTIMONIALS } from '../data';
import { Theme } from '../types';

export function generatePortfolioPDF(theme?: Theme) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 20;
  const contentWidth = pageWidth - 2 * marginX; // 170mm

  // Helper to convert standard hex colors to rgb to ensure complete, bulletproof cross-version rendering in jsPDF
  const hexToRgb = (hex: string): [number, number, number] => {
    const cleanHex = hex.replace('#', '');
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return [r, g, b];
  };

  // Theme Palette mapping with absolute visual parity to the design theme variables
  let bgGradientFrom = '#0e1117';
  let bgGradientTo = '#1c1e24';
  let accentColor = '#eab308'; // Amber gold default
  let secondaryAccent = '#facc15';
  let textWhite = '#ffffff';
  let textMuted = '#94a3b8';
  let textBody = '#e2e8f0';
  let cardBg = '#151922';
  let borderOutline = '#262f40';

  if (theme) {
    if (theme.id === 'emerald-gold') {
      bgGradientFrom = '#05120a';
      bgGradientTo = '#0f291a';
      accentColor = '#fbbf24';       // High-end yellow gold
      secondaryAccent = '#34d399';   // Mint emerald
      textMuted = '#a7f3d0';         // Soft sage
      textBody = '#ecfdf5';          // Off-white ivory
      cardBg = '#0e2618';            // Translucent deep forest card
      borderOutline = '#17472c';     // Gold olive borders
    } else if (theme.id === 'cosmic-neon') {
      bgGradientFrom = '#080414';
      bgGradientTo = '#180a30';
      accentColor = '#f43f5e';       // Pure hot flamingo pink
      secondaryAccent = '#c084fc';   // Electrifying purple
      textMuted = '#d8b4fe';         // Muted cosmic violet
      textBody = '#faf5ff';          // Bright off-white stellar
      cardBg = '#180c2f';            // Midnight neon pod
      borderOutline = '#2d1454';     // Starlight neon borders
    } else if (theme.id === 'sunset-mirage') {
      bgGradientFrom = '#0e040b';
      bgGradientTo = '#290c21';
      accentColor = '#f97316';       // Hot terracotta orange
      secondaryAccent = '#fda4af';   // Warm peach rose
      textMuted = '#fecdd3';         // Muted sunset coral
      textBody = '#fff1f2';          // Off-white warm rose
      cardBg = '#270e20';            // Rich dusk card
      borderOutline = '#3f1534';     // Sunset borders
    } else if (theme.id === 'minimal-slate') {
      bgGradientFrom = '#090a0f';
      bgGradientTo = '#1d2026';
      accentColor = '#38bdf8';       // Modern steel azure blue
      secondaryAccent = '#94a3b8';   // Metallic silver
      textMuted = '#cbd5e1';         // Heavy slate grey
      textBody = '#f8fafc';          // Bright high-contrast chalk
      cardBg = '#1e222b';            // Steel carbon card
      borderOutline = '#2c323f';     // Dark aluminum borders
    }
  }

  // Draw background colors continuously on every single page
  const drawPageBackground = (document: jsPDF) => {
    // Fill top primary gradient color plate across full canvas
    document.setFillColor(...hexToRgb(bgGradientFrom));
    document.rect(0, 0, pageWidth, pageHeight, 'F');

    // Create bottom panel background accent for depth
    document.setFillColor(...hexToRgb(bgGradientTo));
    document.rect(0, pageHeight - 110, pageWidth, 110, 'F');

    // Subtle modern geometric side design ribbon
    document.setFillColor(...hexToRgb(accentColor));
    document.rect(0, 0, 1.5, pageHeight, 'F');
  };

  // Header & Footer helper
  let pageCount = 0;
  const addPageDecorations = (document: jsPDF, title: string) => {
    pageCount++;
    drawPageBackground(document);

    // Skip standard top header lines on the Cover Page
    if (pageCount > 1) {
      document.setDrawColor(...hexToRgb(borderOutline));
      document.setLineWidth(0.3);
      document.line(marginX, 15, pageWidth - marginX, 15);

      // Header Branding Logo text
      document.setFont('helvetica', 'bold');
      document.setFontSize(8.5);
      document.setTextColor(...hexToRgb(textWhite));
      document.text('AKSHARAM SOLUTIONS', marginX, 11);

      // Tiny active theme indicator tag to show customization premium look
      document.setFont('helvetica', 'normal');
      document.setFontSize(7);
      document.setTextColor(...hexToRgb(accentColor));
      document.text(`VISUAL STYLE: ${theme?.name.toUpperCase() || 'EMERALD & GOLD'}`, marginX + 44, 11);

      // Header Section Tag
      document.setFont('helvetica', 'normal');
      document.setTextColor(...hexToRgb(textMuted));
      document.text(title.toUpperCase(), pageWidth - marginX, 11, { align: 'right' });

      // Bottom Footer line
      document.setDrawColor(...hexToRgb(borderOutline));
      document.line(marginX, pageHeight - 15, pageWidth - marginX, pageHeight - 15);

      // Footer Contact email and credentials
      document.setFontSize(7.5);
      document.setTextColor(...hexToRgb(textMuted));
      document.text('Primary Inquiry: sinhasriya230@gmail.com', marginX, pageHeight - 10);
      document.text(`Page 0${pageCount} / 04`, pageWidth - marginX, pageHeight - 10, { align: 'right' });
    }
  };

  // ==========================================
  // PAGE 1: COVER PAGE
  // ==========================================
  addPageDecorations(doc, 'Proposal Cover');
  pageCount = 1; // Explicit page 1 marker

  // Visual Focal Point Accent Card Grid
  let currentY = 32;

  // Tiny top greeting badge
  doc.setFillColor(...hexToRgb(cardBg));
  doc.setDrawColor(...hexToRgb(borderOutline));
  doc.setLineWidth(0.4);
  doc.roundedRect(marginX, currentY, 44, 7, 1.5, 1.5, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(...hexToRgb(accentColor));
  doc.text('AGENCY CAPABILITY BRIEF', marginX + 4, currentY + 4.8);

  currentY += 16;

  // Title: Aksharam Solutions Grand Label
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(32);
  doc.setTextColor(...hexToRgb(textWhite));
  doc.text('AKSHARAM', marginX, currentY);
  currentY += 12;
  doc.text('SOLUTIONS', marginX, currentY);

  currentY += 8;

  // Golden brand statement
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...hexToRgb(accentColor));
  doc.text('PREMIUM IT SOLUTIONS & BRAND ACCELERATION', marginX, currentY);

  // Small visual divider accent line
  currentY += 4;
  doc.setFillColor(...hexToRgb(accentColor));
  doc.rect(marginX, currentY, 35, 1.2, 'F');
  
  currentY += 12;

  // Brand Pitch paragraph beautifully framed
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...hexToRgb(textWhite));
  doc.text('THE VALUE PROPOSITION', marginX, currentY);
  currentY += 6;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(...hexToRgb(textBody));
  const coreStatement = 'We are a results-driven digital strategy and software engineering partner. By intertwining bespoke technical architecture with dynamic client acquisition funnels, we assist rising companies and prominent domestic enterprises in transforming their web footprint into sustained profitability channels.';
  const wrapStatement = doc.splitTextToSize(coreStatement, contentWidth);
  doc.text(wrapStatement, marginX, currentY);
  
  currentY += (wrapStatement.length * 4.8) + 12;

  // Detailed Highlight block container
  doc.setFillColor(...hexToRgb(cardBg));
  doc.roundedRect(marginX, currentY, contentWidth, 54, 3, 3, 'FD');

  // Key pillars checklist
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...hexToRgb(textWhite));
  doc.text('CORE STRATEGIC PILLARS & FOCUS:', marginX + 6, currentY + 8);

  const pillars = [
    '• Custom Technical Portals & Enterprise Databases (Gyan Vihar, Digital Life)',
    '• Streamlined E-Commerce Listing & Catalog Management (Homemonde Lifestyle)',
    '• High-Engagement Creative Ad Layouts & Performance Optimization',
    '• Real-Time Metrics & Predictive Dynamic BI Dashboards',
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...hexToRgb(textBody));
  
  let pillarY = currentY + 16;
  pillars.forEach(pil => {
    // Highlight the dot in accent color if possible
    doc.setTextColor(...hexToRgb(accentColor));
    doc.text('•', marginX + 6, pillarY);
    doc.setTextColor(...hexToRgb(textBody));
    doc.text(pil.substring(2), marginX + 10, pillarY);
    pillarY += 8;
  });

  // Footer Cover card with primary communications
  currentY = pageHeight - 52;
  doc.setFillColor(...hexToRgb(cardBg));
  doc.roundedRect(marginX, currentY, contentWidth, 34, 3, 3, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(...hexToRgb(accentColor));
  doc.text('PRIMARY COMMUNICATIONS DESK', marginX + 6, currentY + 7);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(...hexToRgb(textBody));
  doc.text('Authorized Strategist Point of Contact: Sinhasriya Sinha', marginX + 6, currentY + 14);
  doc.text('Corporate Inquiry Direct Email Address: sinhasriya230@gmail.com', marginX + 6, currentY + 20);
  doc.text('Status: Integrated Remote Delivery & Technical Auditing Desk', marginX + 6, currentY + 26);

  // Absolute Footer Note
  doc.setFontSize(7.5);
  doc.setTextColor(...hexToRgb(textMuted));
  doc.text('MASTER PORTFOLIO PRO BRIEF • CONFIDENTIALITY PROTECTED © 2026', marginX, pageHeight - 10);
  doc.text('OFFICIAL VERSION', pageWidth - marginX, pageHeight - 10, { align: 'right' });


  // ==========================================
  // PAGE 2: CORE SPECIALIZATIONS
  // ==========================================
  doc.addPage();
  addPageDecorations(doc, 'Specialization Matrix');
  currentY = 26;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...hexToRgb(textWhite));
  doc.text('Areas of Technical Specialization', marginX, currentY);
  currentY += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...hexToRgb(textMuted));
  doc.text('Integrated technology development paired with design-forward digital optimization.', marginX, currentY);
  currentY += 10;

  // Loop through first 4 areas of specialization
  const targetSpecializations = SPECIALIZATIONS.slice(0, 4);

  targetSpecializations.forEach((spec) => {
    // Draw spec card box
    doc.setFillColor(...hexToRgb(cardBg));
    doc.setDrawColor(...hexToRgb(borderOutline));
    doc.roundedRect(marginX, currentY, contentWidth, 44, 3, 3, 'FD');

    // Side highlighted border strip matching active accent theme
    doc.setFillColor(...hexToRgb(accentColor));
    doc.rect(marginX, currentY + 1, 1.5, 42, 'F');

    // Title of the service block
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...hexToRgb(accentColor));
    doc.text(spec.title.toUpperCase(), marginX + 6, currentY + 8);

    // Body of the service block
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...hexToRgb(textBody));
    const wrappedSpecDesc = doc.splitTextToSize(spec.description, contentWidth - 14);
    doc.text(wrappedSpecDesc, marginX + 6, currentY + 14);

    // Bottom capabilities line
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...hexToRgb(secondaryAccent));
    doc.text('INTEGRATED COMPONENT ARTIFACTS:', marginX + 6, currentY + 31);

    // Sub-capabilities line
    if (spec.subservices) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8);
      doc.setTextColor(...hexToRgb(textMuted));
      const subList = spec.subservices.slice(0, 3).join('     |     ');
      doc.text(subList, marginX + 6, currentY + 36.5);
    }

    currentY += 50;
  });

  // Small informational footnote at page bottom
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8);
  doc.setTextColor(...hexToRgb(textMuted));
  doc.text('*Full tech stack compatibility: React, Node, Express, Python, Google Maps API, Firestore Cloud Systems.', marginX, pageHeight - 20);


  // ==========================================
  // PAGE 3: CLIENT CASE STUDIES
  // ==========================================
  doc.addPage();
  addPageDecorations(doc, 'Case Performance Report');
  currentY = 26;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...hexToRgb(textWhite));
  doc.text('Strategic Outcomes & Case Studies', marginX, currentY);
  currentY += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...hexToRgb(textMuted));
  doc.text('Empirical performance records tracking systems optimizations and verified commercial returns.', marginX, currentY);
  currentY += 10;

  CLIENT_CASE_STUDIES.forEach((study) => {
    // Card backdrop
    doc.setFillColor(...hexToRgb(cardBg));
    doc.setDrawColor(...hexToRgb(borderOutline));
    doc.roundedRect(marginX, currentY, contentWidth, 59, 3, 3, 'FD');

    // Tag Pill badge at left
    doc.setFillColor(...hexToRgb(borderOutline));
    doc.roundedRect(marginX + 6, currentY + 6, 56, 5.5, 1, 1, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    doc.setTextColor(...hexToRgb(textWhite));
    doc.text(study.tag.toUpperCase(), marginX + 9, currentY + 10);

    // Category highlight label on center
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...hexToRgb(accentColor));
    doc.text(study.category.toUpperCase(), marginX + 68, currentY + 10);

    // Title
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(...hexToRgb(textWhite));
    doc.text(study.title, marginX + 6, currentY + 18);

    // Wrapped Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...hexToRgb(textBody));
    const studyDescWrapped = doc.splitTextToSize(study.description, contentWidth - 14);
    doc.text(studyDescWrapped, marginX + 6, currentY + 23.5);

    // Accent line divider inside card
    doc.setDrawColor(...hexToRgb(borderOutline));
    doc.setLineWidth(0.3);
    doc.line(marginX + 6, currentY + 41, marginX + contentWidth - 6, currentY + 41);

    // Render Metrics side-by-side
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(...hexToRgb(textMuted));
    doc.text('VERIFIED PERFORMANCE BENCHMARK:', marginX + 6, currentY + 45.5);

    let metricX = marginX + 6;
    study.metrics.forEach((metric) => {
      // Metric high-contrast score
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(11);
      doc.setTextColor(...hexToRgb(accentColor));
      doc.text(metric.value, metricX, currentY + 51.5);

      // Metric explanatory label
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7);
      doc.setTextColor(...hexToRgb(textBody));
      doc.text(metric.label, metricX, currentY + 55);

      metricX += 54; // step to next metric Column entry
    });

    currentY += 66;
  });


  // ==========================================
  // PAGE 4: ALLIANCES & ENDORSEMENTS
  // ==========================================
  doc.addPage();
  addPageDecorations(doc, 'Strategic Client Endorsements');
  currentY = 26;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(...hexToRgb(textWhite));
  doc.text('Brands Interwoven & Endorsed', marginX, currentY);
  currentY += 4;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...hexToRgb(textMuted));
  doc.text('Providing customized growth mechanisms with exceptional technical execution across verticals.', marginX, currentY);
  currentY += 10;

  // ALLIANCE GRID TITLE
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...hexToRgb(textWhite));
  doc.text('COOPERATIVE ALLIANCE NETWORK', marginX, currentY);
  currentY += 6;

  // Draw 3 Grid Columns for our exact brands
  let gridX = marginX;
  const colSize = (contentWidth - 8) / 3;

  ESTEEMED_CLIENT_LOGOS.forEach((logo) => {
    doc.setFillColor(...hexToRgb(cardBg));
    doc.setDrawColor(...hexToRgb(borderOutline));
    doc.roundedRect(gridX, currentY, colSize, 19, 2, 2, 'FD');

    // Logo brand Header text centered inside grid box
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...hexToRgb(accentColor));
    doc.text(logo.text.toUpperCase(), gridX + (colSize / 2), currentY + 7.5, { align: 'center' });

    // Category or tagline tiny centered text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(...hexToRgb(textBody));
    doc.text(logo.description, gridX + (colSize / 2), currentY + 13.5, { align: 'center' });

    gridX += colSize + 4;
  });

  currentY += 26;

  // ENDORSEMENTS TITLE
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...hexToRgb(textWhite));
  doc.text('CORPORATE SPONSOR & CLIENT VOICES', marginX, currentY);
  currentY += 6;

  CLIENT_TESTIMONIALS.forEach((test) => {
    // Frame
    doc.setFillColor(...hexToRgb(cardBg));
    doc.setDrawColor(...hexToRgb(borderOutline));
    doc.roundedRect(marginX, currentY, contentWidth, 38, 3, 3, 'FD');

    // Glowing quote mark inside box
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(18);
    doc.setTextColor(...hexToRgb(accentColor));
    doc.text('"', marginX + 4, currentY + 9);

    // Content wrap
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(...hexToRgb(textBody));
    
    const quoteTextWrapped = doc.splitTextToSize(`"${test.quote}"`, contentWidth - 12);
    doc.text(quoteTextWrapped, marginX + 8, currentY + 8.5);

    // Endorser credentials bottom bar
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(...hexToRgb(accentColor));
    doc.text(test.company.toUpperCase(), marginX + 8, currentY + 31.5);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...hexToRgb(textMuted));
    doc.text('   |   Verified Corporate Partner Endorsement Signal', marginX + 8 + doc.getTextWidth(test.company.toUpperCase()) + 2, currentY + 31.5);

    currentY += 45;
  });

  // Master Portfolio end page save
  doc.save('Aksharam_Solutions_Brand_Portfolio.pdf');
}
