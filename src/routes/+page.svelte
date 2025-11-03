<script lang="ts">
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let name = $state('');
	let isLogin = $state(true);
	let loading = $state(false);

	async function handleAuth() {
		loading = true;
		try {
			// Simulate authentication
			await new Promise(resolve => setTimeout(resolve, 1000));

			if (isLogin) {
				console.log('Login attempt:', { email, password });
				// Add login logic here
			} else {
				console.log('Signup attempt:', { name, email, password });
				// Add signup logic here
			}
		} catch (error) {
			console.error('Auth error:', error);
		} finally {
			loading = false;
		}
	}

	function toggleMode() {
		isLogin = !isLogin;
	}

	function goToLogin() {
		goto('/login');
	}

	function goToSignup() {
		goto('/signup');
	}
</script>

<svelte:head>
	<title>Jacky Robin - Your Modern Web Experience</title>
	<meta name="description" content="Sign in or create your account to access Jacky Robin's amazing features" />
</svelte:head>

<div class="min-h-screen flex bg-white dark:bg-gray-900">
	<!-- Left Section - Authentication -->
	<div class="w-full lg:w-1/2 flex flex-col justify-center px-8 lg:px-16 py-12 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-gray-900">
		<div class="max-w-md mx-auto w-full">
			<!-- Logo -->
			<div class="flex items-center justify-center mb-8">
				<div class="w-16 h-16 bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl flex items-center justify-center">
					<span class="text-2xl font-bold text-white">J</span>
				</div>
				<span class="ml-3 text-2xl font-bold text-gray-800 dark:text-white">Jacky Robin</span>
			</div>

			<div class="text-center mb-8">
				<h2 class="text-3xl font-bold text-gray-800 dark:text-white mb-2">
					{isLogin ? 'Welcome Back' : 'Create Account'}
				</h2>
				<p class="text-gray-600 dark:text-gray-400">
					{isLogin ? 'Sign in to your account to continue' : 'Join us and start your journey'}
				</p>
			</div>

			<form onsubmit={handleAuth} class="space-y-6">
				{#if !isLogin}
					<div>
						<label for="name" class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Full Name</label>
						<input
							id="name"
							type="text"
							bind:value={name}
							placeholder="John Doe"
							required
							class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
						/>
					</div>
				{/if}

				<div>
					<label for="email" class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Email Address</label>
					<input
						id="email"
						type="email"
						bind:value={email}
						placeholder="you@example.com"
						required
						class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
					/>
				</div>

				<div>
					<label for="password" class="block text-sm font-medium mb-2 text-gray-700 dark:text-gray-300">Password</label>
					<input
						id="password"
						type="password"
						bind:value={password}
						placeholder="••••••••"
						required
						class="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-all duration-200"
					/>
				</div>

				{#if isLogin}
					<div class="flex items-center justify-between">
						<label class="flex items-center">
							<input type="checkbox" class="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500 dark:focus:ring-purple-600 dark:ring-offset-gray-800 focus:ring-2 dark:bg-gray-700 dark:border-gray-600" />
							<span class="ml-2 text-sm text-gray-600 dark:text-gray-400">Remember me</span>
						</label>
						<a href="/forgot-password" class="text-sm text-purple-600 hover:text-purple-500 dark:text-purple-400">Forgot password?</a>
					</div>
				{/if}

				<button
					type="submit"
					disabled={loading}
					class="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
				>
					{#if loading}
						<span class="inline-block animate-spin">⟳</span> {isLogin ? 'Signing in...' : 'Creating account...'}
					{:else}
						{isLogin ? 'Sign In' : 'Sign Up'}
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
				{isLogin ? "Don't have an account?" : "Already have an account?"}
				<button
					onclick={toggleMode}
					class="font-medium text-purple-600 hover:text-purple-500 dark:text-purple-400 ml-1"
				>
					{isLogin ? 'Sign up' : 'Sign in'}
				</button>
			</p>

			<div class="mt-4 text-center">
				<a href="/login" class="text-sm text-purple-600 hover:text-purple-500 dark:text-purple-400 mr-4">Login Page</a>
				<a href="/signup" class="text-sm text-purple-600 hover:text-purple-500 dark:text-purple-400">Signup Page</a>
			</div>
		</div>
	</div>

	<!-- Right Section - Design/Marketing -->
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
				<h1 class="text-5xl font-bold mb-6">Welcome to Jacky Robin</h1>
				<p class="text-xl mb-8 text-white/90">
					Experience the future of web applications with our stunning design and powerful features.
				</p>
			</div>

			<div class="space-y-6 text-left">
				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">⚡</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Lightning Fast</h3>
						<p class="text-white/80 text-sm">Built with Svelte 5 for optimal performance and instant interactions</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">🎨</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Beautiful Design</h3>
						<p class="text-white/80 text-sm">Modern UI with Tailwind CSS and smooth animations</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">🔒</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Secure & Reliable</h3>
						<p class="text-white/80 text-sm">Enterprise-grade security with PWA capabilities</p>
					</div>
				</div>

				<div class="flex items-start space-x-4 bg-white/10 backdrop-blur-sm rounded-xl p-4">
					<div class="flex-shrink-0 w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
						<span class="text-xl">📱</span>
					</div>
					<div>
						<h3 class="font-semibold mb-1">Mobile First</h3>
						<p class="text-white/80 text-sm">Responsive design that works perfectly on any device</p>
					</div>
				</div>
			</div>

			<div class="mt-12">
				<div class="flex items-center justify-center space-x-8">
					<div class="text-center">
						<div class="text-3xl font-bold">10K+</div>
						<div class="text-sm text-white/70">Users</div>
					</div>
					<div class="text-center">
						<div class="text-3xl font-bold">99.9%</div>
						<div class="text-sm text-white/70">Uptime</div>
					</div>
					<div class="text-center">
						<div class="text-3xl font-bold">24/7</div>
						<div class="text-sm text-white/70">Support</div>
					</div>
				</div>
			</div>
		</div>
	</div>
</div>
