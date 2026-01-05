        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.classList.add('dark');
        } else {
            // Default to dark mode for this specific design request as it showcases the dark UI first
            document.documentElement.classList.add('dark');
        }