const ImageKit = require('@imagekit/nodejs')


const imageKit = new ImageKit({
    publicKey : process.env.IMAGEKIT_PUBLIC_KEY,
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY,
    urlEndpoint : process.env.IMAGEKIT_URL_ENDPOINT
})

async function uploadImage(file, fileName){
    try {
        const base64File = file.toString('base64');
    const response = await imageKit.files.upload({
        file: base64File, 
        fileName: fileName, 
        folder: "/Blog_APP",
    })
    return response
    } catch (error) {
        console.error("ImageKit upload failed:", error);
    throw new Error("Image upload failed");
  }
    }


module.exports = uploadImage;