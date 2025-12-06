// Paylaşım yapıldığında içerik eklemek
document.getElementById('uploadForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Formun sayfayı yeniden yüklemesini engeller
    
    const mediaFile = document.getElementById('mediaFile').files[0];
    const caption = document.getElementById('caption').value;
    
    if (mediaFile && caption) {
        const postElement = document.createElement('div');
        postElement.classList.add('post');
        
        const fileURL = URL.createObjectURL(mediaFile);
        let mediaElement;
        
        if (mediaFile.type.startsWith('image')) {
            mediaElement = document.createElement('img');
            mediaElement.src = fileURL;
        } else if (mediaFile.type.startsWith('video')) {
            mediaElement = document.createElement('video');
            mediaElement.src = fileURL;
            mediaElement.controls = true;
        }
        
        const captionElement = document.createElement('p');
        captionElement.classList.add('caption');
        captionElement.textContent = caption;
        
        postElement.appendChild(mediaElement);
        postElement.appendChild(captionElement);
        
        document.getElementById('posts').prepend(postElement); // En başa ekle
    }
    
    // Formu temizle
    document.getElementById('uploadForm').reset();
});
