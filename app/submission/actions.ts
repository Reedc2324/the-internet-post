import React from 'react'
  
export async function submitVideo(formData: FormData) {
    const url = formData.get("url");
    const category = formData.get("category");

    console.log("URL:", url);
    console.log("Category:", category);

    // Database insertion will go here
}
