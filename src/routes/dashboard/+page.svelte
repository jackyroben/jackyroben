<script lang="ts">
	import { goto } from '$app/navigation';

	function handleLogout() {
		// Add logout logic here
		goto('/');
	}

	function goToHome() {
		goto('/');
	}
</script>

<svelte:head>
	<title>Dashboard - Shaf</title>
	<meta name="description" content="Your Shaf dashboard" />
</svelte:head>

<div class="min-h-screen bg-gray-50 dark:bg-gray-900">
	<!-- Navigation -->
	<nav class="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
		<div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
			<div class="flex justify-between h-16">
				<div class="flex items-center">
					<button
						onclick={goToHome}
						class="flex items-center space-x-3"
					>
						<div class="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center">
							<span class="text-xl font-bold text-white">S</span>
						</div>
						<span class="text-xl font-bold text-gray-800 dark:text-white">Shaf</span>
					</button>
				</div>

				<div class="flex items-center space-x-4">
					<button class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
						<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
						</svg>
					</button>
					<button
						onclick={handleLogout}
						class="px-4 py-2 text-sm font-medium text-white bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 rounded-lg transition-colors"
					>
						Logout
					</button>
				</div>
			</div>
		</div>
	</nav>

	<!-- Main Content -->
	<main class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
		<!-- Welcome Section -->
		<div class="mb-8">
			<h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
				Welcome to Your Dashboard! 🎉
			</h1>
			<p class="text-gray-600 dark:text-gray-400">
				You've successfully logged in. This is your personalized workspace.
			</p>
		</div>

		<!-- Stats Grid -->
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
			<div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600 dark:text-gray-400">Total Projects</p>
						<p class="text-2xl font-bold text-gray-900 dark:text-white">12</p>
					</div>
					<div class="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
						<span class="text-xl">📊</span>
					</div>
				</div>
			</div>

			<div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600 dark:text-gray-400">Active Tasks</p>
						<p class="text-2xl font-bold text-gray-900 dark:text-white">28</p>
					</div>
					<div class="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center">
						<span class="text-xl">✅</span>
					</div>
				</div>
			</div>

			<div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600 dark:text-gray-400">Team Members</p>
						<p class="text-2xl font-bold text-gray-900 dark:text-white">6</p>
					</div>
					<div class="w-12 h-12 bg-purple-100 dark:bg-purple-900 rounded-lg flex items-center justify-center">
						<span class="text-xl">👥</span>
					</div>
				</div>
			</div>

			<div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
				<div class="flex items-center justify-between">
					<div>
						<p class="text-sm font-medium text-gray-600 dark:text-gray-400">Storage Used</p>
						<p class="text-2xl font-bold text-gray-900 dark:text-white">2.4GB</p>
					</div>
					<div class="w-12 h-12 bg-orange-100 dark:bg-orange-900 rounded-lg flex items-center justify-center">
						<span class="text-xl">💾</span>
					</div>
				</div>
			</div>
		</div>

		<!-- Recent Activity & Quick Actions -->
		<div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
			<!-- Recent Activity -->
			<div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
				<h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Recent Activity</h2>
				<div class="space-y-4">
					<div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
						<div class="w-2 h-2 bg-green-500 rounded-full"></div>
						<div class="flex-1">
							<p class="text-sm font-medium text-gray-900 dark:text-white">Project completed</p>
							<p class="text-xs text-gray-500 dark:text-gray-400">2 hours ago</p>
						</div>
					</div>
					<div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
						<div class="w-2 h-2 bg-blue-500 rounded-full"></div>
						<div class="flex-1">
							<p class="text-sm font-medium text-gray-900 dark:text-white">New team member joined</p>
							<p class="text-xs text-gray-500 dark:text-gray-400">5 hours ago</p>
						</div>
					</div>
					<div class="flex items-center space-x-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
						<div class="w-2 h-2 bg-purple-500 rounded-full"></div>
						<div class="flex-1">
							<p class="text-sm font-medium text-gray-900 dark:text-white">Report generated</p>
							<p class="text-xs text-gray-500 dark:text-gray-400">1 day ago</p>
						</div>
					</div>
				</div>
			</div>

			<!-- Quick Actions -->
			<div class="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
				<h2 class="text-xl font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h2>
				<div class="grid grid-cols-2 gap-4">
					<button class="p-4 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-lg hover:shadow-md transition-shadow text-center">
						<div class="w-10 h-10 bg-purple-100 dark:bg-purple-800 rounded-lg flex items-center justify-center mx-auto mb-2">
							<span class="text-xl">➕</span>
						</div>
						<p class="text-sm font-medium text-gray-900 dark:text-white">New Project</p>
					</button>
					<button class="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-lg hover:shadow-md transition-shadow text-center">
						<div class="w-10 h-10 bg-blue-100 dark:bg-blue-800 rounded-lg flex items-center justify-center mx-auto mb-2">
							<span class="text-xl">📈</span>
						</div>
						<p class="text-sm font-medium text-gray-900 dark:text-white">Analytics</p>
					</button>
					<button class="p-4 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-lg hover:shadow-md transition-shadow text-center">
						<div class="w-10 h-10 bg-green-100 dark:bg-green-800 rounded-lg flex items-center justify-center mx-auto mb-2">
							<span class="text-xl">👥</span>
						</div>
						<p class="text-sm font-medium text-gray-900 dark:text-white">Team</p>
					</button>
					<button class="p-4 bg-gradient-to-br from-orange-50 to-red-50 dark:from-orange-900/20 dark:to-red-900/20 rounded-lg hover:shadow-md transition-shadow text-center">
						<div class="w-10 h-10 bg-orange-100 dark:bg-orange-800 rounded-lg flex items-center justify-center mx-auto mb-2">
							<span class="text-xl">⚙️</span>
						</div>
						<p class="text-sm font-medium text-gray-900 dark:text-white">Settings</p>
					</button>
				</div>
			</div>
		</div>

		<!-- Welcome Message -->
		<div class="mt-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl p-8 text-white text-center">
			<h2 class="text-2xl font-bold mb-4">🎊 Welcome to Shaf!</h2>
			<p class="text-white/90 max-w-2xl mx-auto">
				You're all set up and ready to go! Explore your dashboard, create your first project, or invite team members to get started.
			</p>
			<div class="mt-6 flex justify-center space-x-4">
				<button class="px-6 py-3 bg-white text-purple-600 font-semibold rounded-lg hover:bg-gray-100 transition-colors">
					Create First Project
				</button>
				<button class="px-6 py-3 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-lg hover:bg-white/30 transition-colors">
					Take a Tour
				</button>
			</div>
		</div>
	</main>
</div>
