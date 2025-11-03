<script lang="ts">
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let rememberMe = $state(false);
	let loading = $state(false);
	let error = $state('');

	async function handleLogin() {
		loading = true;
		error = '';

		try {
			// Simulate authentication
			await new Promise(resolve => setTimeout(resolve, 1500));

			console.log('Login attempt:', { email, password, rememberMe });

			// Add your actual login logic here
			// const response = await fetch('/api/auth/login', {
			//   method: 'POST',
			//   headers: { 'Content-Type': 'application/json' },
			//   body: JSON.stringify({ email, password, rememberMe })
			// });

			// For demo purposes, simulate successful login
			if (email && password) {
				// Redirect to dashboard or home
				goto('/dashboard');
			} else {
				error = 'Please enter your email and password';
			}
		} catch (err) {
			error = 'Login failed. Please try again.';
			console.error('Login error:', err);
		} finally {
			loading = false;
		}
	}

	function goToSignup() {
		goto('/signup');
	}

	function goToHome() {
		goto('/');
	}
</script>

<svelte:head>
	<title>Login - Shaf</title>
	<meta name="description" content="Sign in to your Shaf account" />
</svelte:head>

<div class="min-h-screen flex bg-white dark:bg-gray-900">
	<!-- Left Section - Login Form -->
	<div class="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 py-12 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900">
		<div class="max-w-md mx-auto w-full">
			<!-- Back to Home -->
			<button
				onclick={goToHome}
				class="flex items-center text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 mb-8 transition-colors"
			>
				<svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
				</svg>
				Back to Home
			</button>

			<!-- Logo -->
			<div class="flex items-center justify-center mb-8">
				<div class="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
					<span class="text-2xl font-bold text-white">S</span>
				</div>
				<span class="ml-3 text-2xl font-bold text-gray-800 dark:text-white">Shaf</span>
			</div>

			<div class="text-center mb-8">
				<h2 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">Welcome Back</h2>
				<p class="text-gray-600 dark:text-gray-400">
					Sign in to your account to continue your journey
				</p>
			</div>

			{#if error}
				<div class="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
					<div class="flex items-center">
						<svg class="w-5 h-5 text-red-600 mr-2" fill="currentColor" viewBox="0 0 20 20">
							<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clip-rule="evenodd"></path>
						</svg>
						<span class="text-red-700 dark:text-red-400">{error}</span>
					</div>
				</div>
			{/if}

			<form onsubmit={handleLogin} class="space-y-6">
				<div>
					<label for="email" class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
					<input
						id="email"
						type="email"
						bind:value={email}
						placeholder="you@example.com"
						required
						autocomplete="email"
						class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
					/>
				</div>

				<div>
					<div class="flex items-center justify-between mb-2">
						<label for="password" class="block text-sm font-medium text-gray-700 dark:text-gray-300">Password</label>
						<a href="/forgot-password" class="text-sm text-purple-600 hover:text-purple-500 dark:text-purple-400">Forgot password?</a>
					</div>
					<input
						id="password"
						type="password"
						bind:value={password}
						placeholder="••••••••"
						required
						autocomplete="current-password"
						class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
					/>
				</div>

				<div class="flex items-center">
					<input
						id="remember"
						type="checkbox"
						bind:checked={rememberMe}
						class="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 dark:focus:ring-purple-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
					/>
					<label for="remember" class="ml-2 text-sm text-gray-600 dark:text-gray-400">Remember me for 30 days</label>
				</div>

				<button
					type="submit"
					disabled={loading}
					class="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{#if loading}
						<span class="inline-block animate-spin">⟳</span> Signing in...
					{:else}
						Sign In
					{/if}
				</button>
			</form>

			<div class="mt-6">
				<div class="relative">
					<div class="absolute inset-0 flex items-center">
						<div class="w-full border-t border-gray-300 dark:border-gray-600"></div>
					</div>
					<div class="relative flex justify-center text-sm">
						<span class="px-2 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900 text-gray-500 dark:text-gray-400">Or continue with</span>
					</div>
				</div>

				<div class="mt-6 grid grid-cols-2 gap-3">
					<button class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-700 text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
						<svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
							<path d="M12.24 10.285V14.4h6.806c-.275 1.765-2.056 5.174-6.806 5.174-4.095 0-7.439-3.389-7.439-7.574s3.345-7.574 7.439-7.574c2.33 0 3.891.989 4.785 1.849l3.254-3.138C18.189 1.186 15.479 0 12.24 0c-6.635 0-12 5.365-12 12s5.365 12 12 12c6.926 0 11.52-4.869 11.52-11.726 0-.788-.085-1.39-.189-1.989H12.24z"/>
						</svg>
						<span class="ml-2">Google</span>
					</button>

					<button class="w-full inline-flex justify-center py-2 px-4 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-700 text-sm font-medium text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-600 transition-colors">
						<svg class="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
							<path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
						</svg>
						<span class="ml-2">GitHub</span>
					</button>
				</div>
			</div>

			<p class="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
				Don't have an account?
				<button
					onclick={goToSignup}
					class="font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400 ml-1"
				>
					Sign up
				</button>
			</p>
		</div>
	</div>

	<!-- Right Section - Design/Features -->
	<div class="hidden lg:flex lg:w-1/2 flex-col justify-center items-center px-12 bg-gradient-to-br from-purple-600 via-pink-600 to-red-600 relative overflow-hidden">
		<!-- Background decoration -->
		<div class="absolute inset-0">
			<div class="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
			<div class="absolute -bottom-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
			<div class="absolute top-1/3 right-1/4 w-32 h-32 bg-white/5 rounded-full blur-lg"></div>
		</div>

		<div class="relative z-10 text-center text-white max-w-lg">
			<div class="mb-8">
				<div class="w-32 h-32 mx-auto mb-6 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center">
					<span class="text-5xl">🔐</span>
				</div>
				<h1 class="text-5xl font-bold mb-6">Welcome Back</h1>
				<p class="text-xl mb-8 text-white/90">
					Your secure gateway to all of Shaf's powerful features and tools.
				</p>
			</div>

			<div class="space-y-6 text-left">
				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">🛡️</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Secure Authentication</h3>
						<p class="text-white/80 text-sm">Industry-standard encryption keeps your data safe and secure</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">⚡</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Instant Access</h3>
						<p class="text-white/80 text-sm">Sign in once and stay connected across all your devices</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">🎯</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Personalized Experience</h3>
						<p class="text-white/80 text-sm">Your workspace, your preferences, your way</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">🌟</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">24/7 Support</h3>
						<p class="text-white/80 text-sm">We're here to help you succeed at every step</p>
					</div>
				</div>
			</div>

			<div class="mt-12">
				<div class="bg-white/10 backdrop-blur-sm rounded-xl p-6">
					<div class="flex items-center justify-center space-x-2 mb-3">
						<svg class="w-5 h-5 text-green-300" fill="currentColor" viewBox="0 0 20 20">
							<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
						</svg>
						<span class="font-semibold text-green-300">Trusted by 10,000+ users</span>
					</div>
					<p class="text-white/70 text-sm">
						Join thousands of professionals who trust Shaf for their daily workflow
					</p>
				</div>
			</div>
		</div>
	</div>
</div>
