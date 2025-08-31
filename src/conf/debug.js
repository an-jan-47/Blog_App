// Debug configuration - use this to test your Appwrite connection
import conf from './conf.js';

export const debugAppwrite = () => {
    console.log('🔧 Appwrite Configuration Debug:');
    console.log('URL:', conf.appwriteUrl);
    console.log('Project ID:', conf.appwriteProjectId);
    console.log('Database ID:', conf.appwriteDatabaseId);
    console.log('Collection ID:', conf.appwriteCollectionId);
    console.log('Bucket ID:', conf.appwriteBucketId);
    
    // Check if any values are undefined or "undefined"
    const issues = [];
    if (!conf.appwriteUrl || conf.appwriteUrl === 'undefined') issues.push('❌ VITE_APPWRITE_URL');
    if (!conf.appwriteProjectId || conf.appwriteProjectId === 'undefined') issues.push('❌ VITE_APPWRITE_PROJECT_ID');
    if (!conf.appwriteDatabaseId || conf.appwriteDatabaseId === 'undefined') issues.push('❌ VITE_APPWRITE_DATABASE_ID');
    if (!conf.appwriteCollectionId || conf.appwriteCollectionId === 'undefined') issues.push('❌ VITE_APPWRITE_COLLECTION_ID');
    if (!conf.appwriteBucketId || conf.appwriteBucketId === 'undefined') issues.push('❌ VITE_BUCKET_COLLECTION_ID');
    
    if (issues.length > 0) {
        console.error('⚠️ Missing Environment Variables:', issues);
        console.error('Please check your .env file and restart the development server');
    } else {
        console.log('✅ All environment variables are configured');
    }
};

export default debugAppwrite;
