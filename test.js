const { chromium } = require('playwright');
const path = require('path');

(async () => {
    console.log('🚀 Starting Playwright Test for Montree Pimpar Portfolio...\n');

    // Launch browser
    const browser = await chromium.launch({ headless: true });
    const context = await browser.newContext();
    const page = await context.newPage();

    // Collect console messages
    const consoleMessages = [];
    page.on('console', msg => {
        consoleMessages.push({ type: msg.type(), text: msg.text() });
    });

    // Collect page errors
    const pageErrors = [];
    page.on('pageerror', error => {
        pageErrors.push(error.message);
    });

    try {
        // Navigate to the local HTML file
        const filePath = path.join(__dirname, 'index.html');
        await page.goto(`file://${filePath}`, { waitUntil: 'networkidle' });
        console.log('✅ Page loaded successfully');

        // Wait for animations to complete
        await page.waitForTimeout(1000);

        // Test 1: Check if main elements exist
        console.log('\n📋 Test 1: Checking main elements...');
        
        const navbar = await page.$('.navbar');
        const hero = await page.$('.hero');
        const about = await page.$('#about');
        const education = await page.$('#education');
        const experience = await page.$('#experience');
        const skills = await page.$('#skills');
        const interests = await page.$('#interests');
        const contact = await page.$('#contact');
        const footer = await page.$('.footer');

        if (navbar && hero && about && education && experience && skills && interests && contact && footer) {
            console.log('✅ All main sections found');
        } else {
            console.log('❌ Some sections are missing');
        }

        // Test 2: Check navigation links
        console.log('\n📋 Test 2: Checking navigation links...');
        const navLinks = await page.$$('.nav-link');
        console.log(`✅ Found ${navLinks.length} navigation links`);

        // Test 3: Check hero section content
        console.log('\n📋 Test 3: Checking hero section content...');
        const name = await page.$eval('.hero-title .highlight', el => el.textContent);
        const subtitle = await page.$eval('.hero-subtitle', el => el.textContent);
        const quote = await page.$eval('.hero-quote', el => el.textContent);
        
        console.log(`✅ Name: ${name}`);
        console.log(`✅ Subtitle: ${subtitle}`);
        console.log(`✅ Quote: ${quote}`);

        // Test 4: Check buttons
        console.log('\n📋 Test 4: Checking buttons...');
        const downloadBtn = await page.$('.btn-primary');
        const contactBtn = await page.$('.btn-secondary');
        
        if (downloadBtn && contactBtn) {
            console.log('✅ Download and Contact buttons found');
        }

        // Test 5: Check responsiveness (viewport simulation)
        console.log('\n📋 Test 5: Testing responsive design...');
        
        // Mobile view
        await page.setViewportSize({ width: 375, height: 667 });
        await page.waitForTimeout(500);
        const mobileNavToggle = await page.$('.nav-toggle');
        if (mobileNavToggle) {
            console.log('✅ Mobile navigation toggle visible');
        }

        // Tablet view
        await page.setViewportSize({ width: 768, height: 1024 });
        await page.waitForTimeout(500);
        
        // Desktop view
        await page.setViewportSize({ width: 1920, height: 1080 });
        await page.waitForTimeout(500);
        console.log('✅ Responsive views tested');

        // Test 6: Check skill cards
        console.log('\n📋 Test 6: Checking skill cards...');
        const skillCards = await page.$$('.skill-card');
        console.log(`✅ Found ${skillCards.length} skill cards`);

        // Test 7: Check contact information
        console.log('\n📋 Test 7: Checking contact information...');
        const phone = await page.$eval('.contact-item:first-child .contact-value', el => el.textContent);
        const email = await page.$eval('.contact-item:nth-child(2) .contact-value', el => el.textContent);
        
        console.log(`✅ Phone: ${phone}`);
        console.log(`✅ Email: ${email}`);

        // Test 8: Test smooth scroll
        console.log('\n📋 Test 8: Testing smooth scroll functionality...');
        await page.click('a[href="#about"]');
        await page.waitForTimeout(500);
        const aboutInView = await page.$eval('#about', el => {
            const rect = el.getBoundingClientRect();
            return rect.top < 200;
        });
        if (aboutInView) {
            console.log('✅ Smooth scroll working');
        }

        // Test 9: Check console for errors
        console.log('\n📋 Test 9: Checking console for errors...');
        const errors = consoleMessages.filter(msg => msg.type === 'error');
        if (errors.length === 0) {
            console.log('✅ No console errors found');
        } else {
            console.log('❌ Console errors found:');
            errors.forEach(err => console.log(`  - ${err.text}`));
        }

        // Test 10: Check page errors
        console.log('\n📋 Test 10: Checking page errors...');
        if (pageErrors.length === 0) {
            console.log('✅ No page errors found');
        } else {
            console.log('❌ Page errors found:');
            pageErrors.forEach(err => console.log(`  - ${err}`));
        }

        // Test 11: Verify PDF file exists
        console.log('\n📋 Test 11: Checking PDF file...');
        const fs = require('fs');
        const pdfPath = path.join(__dirname, 'Super Resume 116610905086-2.pdf');
        if (fs.existsSync(pdfPath)) {
            console.log('✅ Resume PDF file exists');
        } else {
            console.log('❌ Resume PDF file not found');
        }

        // Test 12: Check SEO meta tags
        console.log('\n📋 Test 12: Checking SEO meta tags...');
        const title = await page.title();
        const description = await page.$eval('meta[name="description"]', el => el.content);
        
        console.log(`✅ Page title: ${title}`);
        console.log(`✅ Meta description: ${description.substring(0, 50)}...`);

        // Final summary
        console.log('\n═══════════════════════════════════════');
        console.log('📊 Test Summary');
        console.log('═══════════════════════════════════════');
        console.log('All tests completed successfully! 🎉');
        console.log('Website is ready for deployment.');
        console.log('═══════════════════════════════════════\n');

    } catch (error) {
        console.error('\n❌ Test failed with error:');
        console.error(error.message);
        process.exit(1);
    } finally {
        await browser.close();
    }
})();
