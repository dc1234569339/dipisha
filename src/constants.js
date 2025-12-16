export const getOptimizedImagePath = (imagePath) => {
    const newImgPath=imagePath.startsWith('/') ? imagePath : `/${imagePath}`;
    return `/cdn-cgi/image/format=auto${newImgPath}`;
};