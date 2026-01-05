        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        primary: "#5BCF7A", 
                        secondary: "#FFD233", 
                        "background-light": "#FFFFFF",
                        "background-dark": "#111111",
                        "surface-dark": "#1A1A1A",
                        "dark-bg": "#121212", 
                        "card-dark": "#1E1E1E", 
                        "border-dark": "#2C2C2C",
                    },
                    fontFamily: {
                        display: ["Poppins", "sans-serif"],
                        body: ["Poppins", "sans-serif"],
                    },
                    boxShadow: {
                        'glow': '0 0 50px rgba(91, 207, 122, 0.15)',
                        'floating': '0 10px 30px rgba(0, 0, 0, 0.4)',
                    },
                    backgroundImage: {
                        'dark-gradient': 'linear-gradient(135deg, #121212 0%, #1a1c20 100%)',
                        'subtle-glow': 'radial-gradient(circle at 50% 50%, rgba(30, 30, 35, 0.8) 0%, rgba(18, 18, 18, 0) 70%)',
                    }
                },
            },
        };
