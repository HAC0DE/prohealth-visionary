import type { Config } from "tailwindcss";

export default {
	darkMode: ["class"],
	content: [
		"./pages/**/*.{ts,tsx}",
		"./components/**/*.{ts,tsx}",
		"./app/**/*.{ts,tsx}",
		"./src/**/*.{ts,tsx}",
	],
	prefix: "",
	theme: {
		container: {
			center: true,
			padding: '2rem',
			screens: {
				'2xl': '1400px'
			}
		},
		extend: {
			fontFamily: {
				'inter': ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
				'poppins': ['Poppins', 'sans-serif'],
				'sans': ['Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
			},
			fontSize: {
				'display-xl': ['4.5rem', { lineHeight: '1.1', fontWeight: '800' }],
				'display-l': ['3.75rem', { lineHeight: '1.1', fontWeight: '800' }],
				'display-m': ['3rem', { lineHeight: '1.2', fontWeight: '700' }],
				'heading-xl': ['2.5rem', { lineHeight: '1.2', fontWeight: '700' }],
				'heading-l': ['2rem', { lineHeight: '1.25', fontWeight: '600' }],
				'heading-m': ['1.5rem', { lineHeight: '1.3', fontWeight: '600' }],
				'heading-s': ['1.25rem', { lineHeight: '1.4', fontWeight: '500' }],
				'body-l': ['1.125rem', { lineHeight: '1.6', fontWeight: '400' }],
				'body-m': ['1rem', { lineHeight: '1.5', fontWeight: '400' }],
				'body-s': ['0.875rem', { lineHeight: '1.5', fontWeight: '400' }],
				'caption': ['0.75rem', { lineHeight: '1.4', fontWeight: '400' }],
			},
			colors: {
				// Medical Design System Colors
				'royal-medical-blue': 'hsl(var(--royal-medical-blue))',
				'deep-navy': 'hsl(var(--deep-navy))',
				'medical-teal': 'hsl(var(--medical-teal))',
				'healing-purple': 'hsl(var(--healing-purple))',
				'soft-lavender': 'hsl(var(--soft-lavender))',
				'success-green': 'hsl(var(--success-green))',
				'clean-silver': 'hsl(var(--clean-silver))',
				'primary-text': 'hsl(var(--primary-text))',
				'secondary-text': 'hsl(var(--secondary-text))',
				'accent-text': 'hsl(var(--accent-text))',
				'success-text': 'hsl(var(--success-text))',
				'error-text': 'hsl(var(--error-text))',
				
				// Semantic Colors
				border: 'hsl(var(--border))',
				input: 'hsl(var(--input))',
				ring: 'hsl(var(--ring))',
				background: 'hsl(var(--background))',
				foreground: 'hsl(var(--foreground))',
				primary: {
					DEFAULT: 'hsl(var(--primary))',
					foreground: 'hsl(var(--primary-foreground))'
				},
				secondary: {
					DEFAULT: 'hsl(var(--secondary))',
					foreground: 'hsl(var(--secondary-foreground))'
				},
				destructive: {
					DEFAULT: 'hsl(var(--destructive))',
					foreground: 'hsl(var(--destructive-foreground))'
				},
				muted: {
					DEFAULT: 'hsl(var(--muted))',
					foreground: 'hsl(var(--muted-foreground))'
				},
				accent: {
					DEFAULT: 'hsl(var(--accent))',
					foreground: 'hsl(var(--accent-foreground))'
				},
				popover: {
					DEFAULT: 'hsl(var(--popover))',
					foreground: 'hsl(var(--popover-foreground))'
				},
				card: {
					DEFAULT: 'hsl(var(--card))',
					foreground: 'hsl(var(--card-foreground))'
				},
			},
			backgroundImage: {
				'hero-gradient': 'var(--hero-gradient)',
				'cta-gradient': 'var(--cta-gradient)',
				'section-gradient': 'var(--section-gradient)',
				'card-gradient': 'var(--card-gradient)',
			},
			boxShadow: {
				'medical': 'var(--shadow-medical)',
				'elegant': 'var(--shadow-elegant)',
				'glow': 'var(--shadow-glow)',
				'lift': 'var(--shadow-lift)',
			},
			borderRadius: {
				lg: 'var(--radius)',
				md: 'calc(var(--radius) - 2px)',
				sm: 'calc(var(--radius) - 4px)'
			},
			keyframes: {
				'accordion-down': {
					from: {
						height: '0'
					},
					to: {
						height: 'var(--radix-accordion-content-height)'
					}
				},
				'accordion-up': {
					from: {
						height: 'var(--radix-accordion-content-height)'
					},
					to: {
						height: '0'
					}
				}
			},
			animation: {
				'accordion-down': 'accordion-down 0.2s ease-out',
				'accordion-up': 'accordion-up 0.2s ease-out'
			}
		}
	},
	plugins: [require("tailwindcss-animate")],
} satisfies Config;
