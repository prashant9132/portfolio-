 // Initialize PDF.js worker engine natively
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';

    async function searchLicense() {
        const pdfFile = document.getElementById('districtSelect').value;
        const query = document.getElementById('searchInput').value.trim();
        
        const loadingBox = document.getElementById('statusLoading');
        const printedBox = document.getElementById('statusPrinted');
        const notFoundBox = document.getElementById('statusNotFound');

        // Hide old outputs
        loadingBox.style.display = 'none';
        printedBox.style.display = 'none';
        notFoundBox.style.display = 'none';

        if (!query) {
            alert('Please enter a license number or applicant ID.');
            return;
        }

        // Show loading screen
        loadingBox.style.display = 'block';

        try {
            // Fetch the PDF binary array directly from your root directory context
            const response = await fetch(pdfFile);
            if (!response.ok) throw new Error("PDF file could not be fetched from directory.");
            
            const arrayBuffer = await response.arrayBuffer();
            
            // Load the document using the PDF.js engine API
            const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
            let queryFound = false;

            // Loop through every page of the PDF sequentially
            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                const page = await pdf.getPage(pageNum);
                const textContent = await page.getTextContent();
                
                // Combine all text segments into a single readable string
                const pageText = textContent.items.map(item => item.str).join(" ");

                // Search case-insensitive to avoid string formatting issues
                if (pageText.toLowerCase().includes(query.toLowerCase())) {
                    queryFound = true;
                    break; 
                }
            }

            loadingBox.style.display = 'none';
            if (queryFound) {
                printedBox.style.display = 'block';
            } else {
                notFoundBox.style.display = 'block';
            }

        } catch (error) {
            loadingBox.style.display = 'none';
            alert("System Error: Could not read or locate '" + pdfFile + "'. Ensure the PDF matches the lowercase naming schema exactly and sit in the root folder.");
            console.error(error);
        }
    }