document.getElementById('userForm').addEventListener('submit', async function(event) {
    event.preventDefault(); // Prevent the default form submission behavior

    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    console.log(data); // Log the data to check if it's correct

    try {
        const response = await fetch('https://posttest1-flame.vercel.app/api', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        if (response.ok) {
            alert('Data submitted successfully!');
        } else {
            throw new Error('Error submitting data: ' + response.statusText);
        }
    } catch (error) {
        console.error('Error:', error);
        alert('Failed to submit data. Please try again later.');
    }
});
                      
