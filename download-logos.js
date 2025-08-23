import fs from 'fs';
import https from 'https';
import http from 'http';
import path from 'path';
import { URL } from 'url';
import { fileURLToPath } from 'url';

// Get __dirname equivalent for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// List of sponsors that need logos (currently using placeholder.svg)
const sponsorsNeedingLogos = [
  { id: 7, name: "Tork Motors", filename: "tork-motors.png" },
  { id: 8, name: "Royal Brothers", filename: "royal-brothers.png" },
  { id: 9, name: "Bounce", filename: "bounce.png" },
  { id: 10, name: "Celio", filename: "celio.png" },
  { id: 11, name: "Peter England", filename: "peter-england.png" },
  { id: 12, name: "Cornitos", filename: "cornitos.png" },
  { id: 13, name: "Soulfull", filename: "soulfull.png" },
  { id: 14, name: "Unibic", filename: "unibic.png" },
  { id: 15, name: "Fever 104 FM", filename: "fever-104-fm.png" },
  { id: 16, name: "ELV Projects", filename: "elv-projects.png" },
  { id: 17, name: "Excel Care Hospital", filename: "excel-care-hospital.png" },
  { id: 18, name: "AV Multispeciality Hospital", filename: "av-multispeciality-hospital.png" },
  { id: 19, name: "The Desi Tote", filename: "the-desi-tote.png" },
  { id: 20, name: "Track and Trail", filename: "track-and-trail.png" }
];

// Known logo URLs for some companies (you can add more as you find them)
const knownLogoUrls = {
  "Tork Motors": "https://torkmotors.com/assets/images/logo.png",
  "Royal Brothers": "https://www.royalbrothers.com/assets/images/logo.png",
  "Bounce": "https://www.bounce.bike/static/images/logo.png",
  "Celio": "https://www.celio.com/on/demandware.static/Sites-celio-Site/-/default/dw4c8b8f8f/images/logo/celio-logo.svg",
  "Peter England": "https://www.peterengland.com/assets/images/logo.png",
  "Cornitos": "https://www.cornitos.in/assets/images/logo.png",
  "Soulfull": "https://www.soulfull.in/assets/images/logo.png",
  "Unibic": "https://www.unibic.in/assets/images/logo.png",
  "Fever 104 FM": "https://www.fever104.fm/assets/images/logo.png"
};

// Function to download a file from URL
function downloadFile(url, destination) {
  return new Promise((resolve, reject) => {
    const parsedUrl = new URL(url);
    const client = parsedUrl.protocol === 'https:' ? https : http;
    
    const file = fs.createWriteStream(destination);
    
    client.get(url, (response) => {
      if (response.statusCode === 200) {
        response.pipe(file);
        file.on('finish', () => {
          file.close();
          console.log(`✅ Downloaded: ${path.basename(destination)}`);
          resolve();
        });
      } else if (response.statusCode === 301 || response.statusCode === 302) {
        // Handle redirect
        downloadFile(response.headers.location, destination)
          .then(resolve)
          .catch(reject);
      } else {
        console.log(`❌ Failed to download ${url}: ${response.statusCode}`);
        fs.unlink(destination, () => {}); // Delete the file on error
        reject(new Error(`HTTP ${response.statusCode}`));
      }
    }).on('error', (err) => {
      console.log(`❌ Error downloading ${url}:`, err.message);
      fs.unlink(destination, () => {}); // Delete the file on error
      reject(err);
    });
  });
}

// Function to search for company logo online (using a free API or common patterns)
function findCompanyLogo(companyName) {
  // Common patterns for company logos
  const commonPatterns = [
    `https://logo.clearbit.com/${companyName.toLowerCase().replace(/\s+/g, '')}.com`,
    `https://www.google.com/s2/favicons?domain=${companyName.toLowerCase().replace(/\s+/g, '')}.com&sz=128`,
  ];
  
  return commonPatterns;
}

// Create logos directory if it doesn't exist
const logosDir = path.join(__dirname, 'public', 'logos');
if (!fs.existsSync(logosDir)) {
  fs.mkdirSync(logosDir, { recursive: true });
  console.log('📁 Created logos directory');
}

// Main function to download logos
async function downloadLogos() {
  console.log('🚀 Starting logo download process...\n');
  
  for (const sponsor of sponsorsNeedingLogos) {
    console.log(`📥 Processing: ${sponsor.name}`);
    
    let logoUrl = knownLogoUrls[sponsor.name];
    
    if (!logoUrl) {
      // Try common patterns
      const patterns = findCompanyLogo(sponsor.name);
      logoUrl = patterns[0]; // Use Clearbit first
      console.log(`🔍 Trying: ${logoUrl}`);
    }
    
    if (logoUrl) {
      const destination = path.join(logosDir, sponsor.filename);
      
      try {
        await downloadFile(logoUrl, destination);
      } catch (error) {
        // If Clearbit fails, try Google favicons
        if (logoUrl.includes('clearbit')) {
          const patterns = findCompanyLogo(sponsor.name);
          logoUrl = patterns[1]; // Try Google favicons
          console.log(`🔄 Retrying with: ${logoUrl}`);
          
          try {
            await downloadFile(logoUrl, destination);
          } catch (error2) {
            console.log(`❌ Could not find logo for ${sponsor.name}`);
          }
        }
      }
    }
    
    console.log(''); // Empty line for readability
  }
  
  console.log('✅ Logo download process completed!');
  console.log('\n📝 Next steps:');
  console.log('1. Check the public/logos folder for downloaded logos');
  console.log('2. Manually search and download any missing logos');
  console.log('3. Update the Sponsors.tsx file with new logo paths');
  console.log('4. Run the update script to automatically update the sponsor data');
}

// Function to generate updated sponsor data with new logo paths
function generateUpdatedSponsorData() {
  console.log('\n🔄 Generating updated sponsor data...');
  
  const updatedSponsors = sponsorsNeedingLogos.map(sponsor => {
    const logoPath = `/logos/${sponsor.filename}`;
    return `    {
      id: ${sponsor.id},
      name: "${sponsor.name}",
      logo: "${logoPath}",
      // ... keep existing description and contribution
    }`;
  });
  
  console.log('\n📋 Copy and paste these updated entries into your Sponsors.tsx:');
  console.log(updatedSponsors.join(',\n'));
}

// Run the script
if (import.meta.url === `file://${process.argv[1]}`) {
  downloadLogos().then(() => {
    generateUpdatedSponsorData();
  });
}

export { downloadLogos, sponsorsNeedingLogos };
