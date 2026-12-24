function verifyCredentials(email, password) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve({ email: email, name: "John Doe" });
        }, 4000);
    });
}  

async function loginUser(email, password) {
    try {
        const user = await verifyCredentials(email, password);
        console.log("User logged in:", user);
    } catch (error) {
        console.error("Login failed:", error);
    }
}
loginUser("john@example.com", "password123");