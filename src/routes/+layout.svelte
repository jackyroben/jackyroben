<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { pwaInfo } from 'virtual:pwa-info';

	let { children } = $props();

	let webManifestLink = $state('');
	let showInstallPrompt = $state(false);
	let showMobileInstallPrompt = $state(false);
	let deferredPrompt = $state<any>(null);
	let isMobile = $state(false);

	// Detect if user is on mobile device
	function detectMobileDevice(): boolean {
		const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;

		// Check for common mobile indicators
		const isMobileUserAgent = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent);
		const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
		const isSmallScreen = window.innerWidth <= 768;

		// Updated logic: Show mobile popup for mobile devices OR when screen is small (for testing)
		return isMobileUserAgent || (isTouchDevice && isSmallScreen) || isSmallScreen;
	}

	// Check if user is on iOS
	function isIOS(): boolean {
		return /iPad|iPhone|iPod/.test(navigator.userAgent);
	}

	// Check if user is on Android
	function isAndroid(): boolean {
		return /android/.test(navigator.userAgent);
	}

	// Set web manifest link
	$effect(() => {
		webManifestLink = pwaInfo ? pwaInfo.webManifest.linkTag : '';
	});

	// Check if install prompt should be shown
	function checkShowInstallPrompt() {
		const shouldShow = isMobile && deferredPrompt && !localStorage.getItem('shaf-mobile-install-dismissed');
		if (shouldShow) {
			showMobileInstallPrompt = true;
		}
	}

	// Detect mobile device on mount and resize
	onMount(async () => {
		// Initial mobile detection
		isMobile = detectMobileDevice();

		// Update mobile detection on window resize
		const handleResize = () => {
			const wasMobile = isMobile;
			isMobile = detectMobileDevice();

			// If we transitioned to mobile and have a deferred prompt, show it
			if (!wasMobile && isMobile && deferredPrompt) {
				console.log('Transitioned to mobile view, showing install prompt');
				checkShowInstallPrompt();
			}
		};
		window.addEventListener('resize', handleResize);

		if (pwaInfo) {
			const { registerSW } = await import('virtual:pwa-register');
			registerSW({
				immediate: true,
				onRegistered(r) {
					console.log('SW Registered:', r);
				},
				onRegisterError(error) {
					console.error('SW registration error:', error);
				}
			});

			// Setup install prompt
			window.addEventListener('beforeinstallprompt', (e) => {
				e.preventDefault();
				deferredPrompt = e;
				console.log('Install prompt captured, isMobile:', isMobile);

				// Show different prompts based on device
				if (isMobile) {
					showMobileInstallPrompt = true;
				} else {
					showInstallPrompt = true;
				}
			});

			// Hide install prompt after successful installation
			window.addEventListener('appinstalled', () => {
				showInstallPrompt = false;
				showMobileInstallPrompt = false;
				deferredPrompt = null;
				localStorage.removeItem('shaf-mobile-install-dismissed');
			});
		}

		return () => {
			window.removeEventListener('resize', handleResize);
		};
	});

	async function installPWA() {
		if (deferredPrompt) {
			deferredPrompt.prompt();
			const { outcome } = await deferredPrompt.userChoice;
			console.log(`User response to install prompt: ${outcome}`);
			deferredPrompt = null;
			showInstallPrompt = false;
			showMobileInstallPrompt = false;
		}
	}

	function getMobileInstallInstructions(): string {
		if (isIOS()) {
			return 'Tap the Share button and then "Add to Home Screen"';
		} else if (isAndroid()) {
			return 'Tap the menu button and then "Install app" or "Add to Home Screen"';
		}
		return 'Look for the "Install" or "Add to Home Screen" option in your browser menu';
	}

	function dismissMobileInstallPrompt() {
		showMobileInstallPrompt = false;
		// Store dismissal in localStorage to not show again for a while (24 hours)
		localStorage.setItem('shaf-mobile-install-dismissed', Date.now().toString());
		console.log('Mobile install prompt dismissed');
	}


</script>

<svelte:head>
	{@html webManifestLink}
	<meta name="theme-color" content="#9333ea" />
	<meta name="mobile-web-app-capable" content="yes" />
	<meta name="apple-mobile-web-app-status-bar-style" content="default" />
	<meta name="apple-mobile-web-app-title" content="Jacky Robin" />
</svelte:head>

{#if showInstallPrompt}
	<div class="fixed top-4 right-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-xl p-4 max-w-sm border border-gray-200 dark:border-gray-700">
		<div class="flex items-center space-x-3">
			<div class="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
				<span class="text-white font-bold text-lg">J</span>
			</div>
			<div class="flex-1">
				<h3 class="font-semibold text-gray-900 dark:text-white">Install Jacky Robin App</h3>
				<p class="text-sm text-gray-600 dark:text-gray-400">Install our app for a better experience!</p>
			</div>
			<button
				onclick={installPWA}
				class="px-3 py-1 bg-purple-600 hover:bg-purple-700 text-white text-sm font-medium rounded-md transition-colors"
			>
				Install
			</button>
			<button
				onclick={() => showInstallPrompt = false}
				class="ml-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
			>
				✕
			</button>
		</div>
	</div>
{/if}

<!-- Mobile Install Popup -->
{#if showMobileInstallPrompt}
	<div class="fixed inset-0 z-50 flex items-end justify-center sm:hidden">
		<!-- Backdrop -->
		<button
			type="button"
			class="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm"
			onclick={dismissMobileInstallPrompt}
			onkeydown={(e) => e.key === 'Escape' && dismissMobileInstallPrompt()}
			aria-label="Close install prompt"
			tabindex="-1"
		></button>

		<!-- Mobile Install Card -->
		<div class="relative bg-white dark:bg-gray-800 rounded-t-3xl shadow-2xl w-full max-w-lg p-6 transform transition-all duration-300 animate-slide-up">
			<!-- Handle Bar -->
			<div class="w-12 h-1 bg-gray-300 dark:bg-gray-600 rounded-full mx-auto mb-4"></div>

			<div class="text-center">
				<!-- App Icon -->
				<div class="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center shadow-lg">
					<span class="text-white font-bold text-2xl">J</span>
				</div>

				<!-- Title -->
				<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">
					Install Jacky Robin App
				</h2>

				<!-- Description -->
				<p class="text-gray-600 dark:text-gray-300 mb-6">
					Get the best experience with our mobile app! Install Jacky Robin to your home screen for quick access and offline features.
				</p>

				<!-- Benefits -->
				<div class="bg-purple-50 dark:bg-purple-900/20 rounded-xl p-4 mb-6">
					<div class="flex items-center justify-center space-x-6 text-sm text-purple-700 dark:text-purple-300">
						<div class="flex items-center">
							<span class="text-lg mr-1">⚡</span>
							<span>Fast</span>
						</div>
						<div class="flex items-center">
							<span class="text-lg mr-1">📱</span>
							<span>Offline</span>
						</div>
						<div class="flex items-center">
							<span class="text-lg mr-1">🎨</span>
							<span>Beautiful</span>
						</div>
					</div>
				</div>

				<!-- Install Button -->
				{#if deferredPrompt}
					<button
						onclick={installPWA}
						class="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-xl shadow-lg transform transition-all duration-200 hover:scale-105 mb-3"
					>
						🚀 Install Now
					</button>
				{:else}
					<!-- Manual Instructions for iOS -->
					{#if isIOS()}
						<div class="text-left bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-4">
							<p class="text-sm font-medium text-gray-900 dark:text-white mb-2">How to install:</p>
							<div class="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
								<span class="text-lg">📤</span>
								<span>Tap Share</span>
								<span class="mx-1">→</span>
								<span class="text-lg">🏠</span>
								<span>Add to Home Screen</span>
							</div>
						</div>
					{:else if isAndroid()}
						<!-- Manual Instructions for Android -->
						<div class="text-left bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-4">
							<p class="text-sm font-medium text-gray-900 dark:text-white mb-2">How to install:</p>
							<div class="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
								<span class="text-lg">⋮</span>
								<span>Menu</span>
								<span class="mx-1">→</span>
								<span class="text-lg">📱</span>
								<span>Install App / Add to Home Screen</span>
							</div>
						</div>
					{:else}
						<!-- Generic Instructions -->
						<div class="text-left bg-gray-50 dark:bg-gray-700 rounded-xl p-4 mb-4">
							<p class="text-sm text-gray-600 dark:text-gray-300">
								{getMobileInstallInstructions()}
							</p>
						</div>
					{/if}
				{/if}

				<!-- Dismiss Button -->
				<button
					onclick={dismissMobileInstallPrompt}
					class="w-full py-3 text-gray-500 dark:text-gray-400 font-medium hover:text-gray-700 dark:hover:text-gray-200 transition-colors"
				>
					Not Now
				</button>
			</div>
		</div>
	</div>

	<style>
		@keyframes slide-up {
			from {
				transform: translateY(100%);
			}
			to {
				transform: translateY(0);
			}
		}

		.animate-slide-up {
			animation: slide-up 0.3s ease-out;
		}
	</style>
{/if}



{@render children()}
