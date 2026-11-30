<script lang="ts">
	import AlertBanner from '#lib/components/simple/notifiers/AlertBanner.svelte';
	import Button from '#lib/components/simple/buttons/Button.svelte';

	let { size = 'sm', width = 360 }: { size?: 'sm' | 'md' | 'lg'; width?: number } = $props();
</script>

<div style="width: {width}px">
	<AlertBanner title="License expiring" description="Your license ends in 19 days. Choose a plan to keep going.">
		{#snippet appendSnippet()}
			<Button {size} buttonType="text">Choose a plan</Button>
			<Button {size} buttonType="text">Call me</Button>
		{/snippet}
	</AlertBanner>
</div>
