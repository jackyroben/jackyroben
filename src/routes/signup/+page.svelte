<script lang="ts">
	import { goto } from '$app/navigation';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let confirmPassword = $state('');
	let agreeToTerms = $state(false);
	let loading = $state(false);
	let error = $state('');

	function validateForm() {
		if (!name || !email || !password || !confirmPassword) {
			error = 'Please fill in all fields';
			return false;
		}

		if (password.length < 8) {
			error = 'Password must be at least 8 characters long';
			return false;
		}

		if (password !== confirmPassword) {
			error = 'Passwords do not match';
			return false;
		}

		if (!agreeToTerms) {
			error = 'Please agree to the Terms of Service and Privacy Policy';
			return false;
		}

		return true;
	}

	async function handleSignup() {
		loading = true;
		error = '';

		try {
			if (!validateForm()) {
				loading = false;
				return;
			}

			// Simulate authentication
			await new Promise(resolve => setTimeout(resolve, 1500));

			console.log('Signup attempt:', { name, email, password });

			// Add your actual signup logic here
			// const response = await fetch('/api/auth/signup', {
			//   method: 'POST',
			//   headers: { 'Content-Type': 'application/json' },
			//   body: JSON.stringify({ name, email, password })
			// });

			// For demo purposes, simulate successful signup
			// Redirect to dashboard or login
			goto('/dashboard');
		} catch (err) {
			error = 'Signup failed. Please try again.';
			console.error('Signup error:', err);
		} finally {
			loading = false;
		}
	}

	function goToLogin() {
		goto('/login');
	}

	function goToHome() {
		goto('/');
	}
</script>

<svelte:head>
	<title>Sign Up - Shaf</title>
	<meta name="description" content="Create your Shaf account and get started" />
</svelte:head>

<div class="min-h-screen flex bg-white dark:bg-gray-900">
	<!-- Left Section - Signup Form -->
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
				<h2 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">Create Account</h2>
				<p class="text-gray-600 dark:text-gray-400">
					Join us and start your amazing journey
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

			<form onsubmit={handleSignup} class="space-y-6">
				<div>
					<label for="name" class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Full Name</label>
					<input
						id="name"
						type="text"
						bind:value={name}
						placeholder="John Doe"
						required
						autocomplete="name"
						class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
					/>
				</div>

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
					<label for="password" class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Password</label>
					<input
						id="password"
						type="password"
						bind:value={password}
						placeholder="Create a strong password"
						required
						autocomplete="new-password"
						minlength="8"
						class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
					/>
					<p class="mt-1 text-sm text-gray-500 dark:text-gray-400">Must be at least 8 characters long</p>
				</div>

				<div>
					<label for="confirmPassword" class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Confirm Password</label>
					<input
						id="confirmPassword"
						type="password"
						bind:value={confirmPassword}
						placeholder="Confirm your password"
						required
						autocomplete="new-password"
						class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
					/>
				</div>

				<div class="flex items-start">
					<input
						id="terms"
						type="checkbox"
						bind:checked={agreeToTerms}
						class="w-4 h-4 mt-1 text-purple-600 border-gray-300 rounded focus:ring-purple-500 dark:focus:ring-purple-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600"
					/>
					<label for="terms" class="ml-3 text-sm text-gray-600 dark:text-gray-400">
						I agree to the <a href="/terms" class="text-purple-600 hover:text-purple-500 dark:text-purple-400">Terms of Service</a> and <a href="/privacy" class="text-purple-600 hover:text-purple-500 dark:text-purple-400">Privacy Policy</a>
					</label>
				</div>

				<button
					type="submit"
					disabled={loading}
					class="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{#if loading}
						<span class="inline-block animate-spin">⟳</span> Creating account...
					{:else}
						Create Account
					{/if}
				</button>
			</form>

			<div class="mt-6">
				<div class="relative">
					<div class="absolute inset-0 flex items-center">
						<div class="w-full border-t border-gray-300 dark:border-gray-600"></div>
					</div>
					<div class="relative flex justify-center text-sm">
						<span class="px-2 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900 text-gray-500 dark:text-gray-400">Or sign up with</span>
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
				Already have an account?
				<button
					onclick={goToLogin}
					class="font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400 ml-1"
				>
					Sign in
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
					<span class="text-5xl">🚀</span>
				</div>
				<h1 class="text-5xl font-bold mb-6">Join Shaf Today</h1>
				<p class="text-xl mb-8 text-white/90">
					Start your journey with us and unlock powerful features to transform your workflow.
				</p>
			</div>

			<div class="space-y-6 text-left">
				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">🎁</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Free Forever Plan</h3>
						<p class="text-white/80 text-sm">Get started with our generous free tier, no credit card required</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">⚡</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Instant Setup</h3>
						<p class="text-white/80 text-sm">Create your account and start using Shaf in under 60 seconds</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">🌟</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Powerful Features</h3>
						<p class="text-white/80 text-sm">Access all the tools you need to succeed in one platform</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">🤝</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Community Support</h3>
						<p class="text-white/80 text-sm">Join thousands of users and get help when you need it</p>
					</div>
				</div>
			</div>

			<div class="mt-12">
				<div class="bg-white/10 backdrop-blur-sm rounded-xl p-6">
					<h3 class="font-semibold mb-3 text-center">What Our Users Say</h3>
					<div class="flex items-center justify-center space-x-1 mb-2">
						{#each Array(5) as _}
							<svg class="w-5 h-5 text-yellow-300" fill="currentColor" viewBox="0 0 20 20">
								<path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
							</svg>
						{/each}
					</div>
					<p class="text-white/70 text-sm italic">
						"Shaf transformed how we work. It's intuitive, powerful, and exactly what we needed."
					</p>
					<p class="text-white/60 text-xs mt-2">- Sarah Chen, Product Manager</p>
				</div>
			</div>
		</div>
	</div>
</div>
