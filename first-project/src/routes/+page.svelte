<script>
    let { data } = $props();

    const members = data.members
</script>
<h1>hoi</h1>

{#each members as member}
<a href="/{member.id}">{member.name}</a><br/>
{/each}