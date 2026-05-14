/**
 * Storyblok Integration Test
 *
 * This script helps verify that your Storyblok integration is working correctly.
 * Run it to check your connection and content structure.
 *
 * Usage: node test-storyblok.mjs
 */

import { storyblokInit, apiPlugin } from '@storyblok/js';

const STORYBLOK_ACCESS_TOKEN = process.env.STORYBLOK_ACCESS_TOKEN;

if (!STORYBLOK_ACCESS_TOKEN) {
  console.error(
    '❌ Error: STORYBLOK_ACCESS_TOKEN is not set in your environment variables'
  );
  console.log('Please create a .env file with your Storyblok access token:');
  console.log('STORYBLOK_ACCESS_TOKEN=your-token-here');
  process.exit(1);
}

console.log('🔍 Testing Storyblok connection...\n');

const { storyblokApi } = storyblokInit({
  accessToken: STORYBLOK_ACCESS_TOKEN,
  use: [apiPlugin],
  apiOptions: {
    region: 'us',
  },
});

async function testConnection() {
  try {
    console.log('✅ Storyblok API initialized successfully\n');

    // Test fetching latest updates
    console.log('📰 Testing latest updates...');
    const updateResult = await storyblokApi.get('cdn/stories', {
      version: 'published',
      starts_with: 'en/latest-updates/',
      is_startpage: false,
    });

    console.log(
      `   Found ${updateResult.data.stories.length} latest update(s)`
    );
    if (updateResult.data.stories.length > 0) {
      console.log(`   Example: "${updateResult.data.stories[0].name}"`);
    }

    // Test Spanish content
    console.log('\n🌐 Testing Spanish content...');
    const esResult = await storyblokApi.get('cdn/stories', {
      version: 'published',
      starts_with: 'es/',
      is_startpage: false,
    });

    console.log(
      `   Found ${esResult.data.stories.length} Spanish content item(s)`
    );

    console.log(
      '\n✅ All tests passed! Your Storyblok integration is working correctly.'
    );
    console.log('\n📚 Next steps:');
    console.log(
      '   1. Create latest updates in Storyblok under "en/latest-updates/"'
    );
    console.log('   2. Run "yarn dev" to see your content on the website');
  } catch (error) {
    console.error('\n❌ Error testing Storyblok connection:');
    console.error(error.message);

    if (error.message.includes('401')) {
      console.log('\n💡 Your access token may be invalid. Please check:');
      console.log('   1. The token is correct in your .env file');
      console.log(
        "   2. You're using the Preview token (not Public) for testing"
      );
      console.log('   3. The token has not expired');
    }

    process.exit(1);
  }
}

testConnection();
