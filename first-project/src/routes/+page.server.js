export async function load({url}){
    const membersResponse = await fetch('https://fdnd.directus.app/items/person?fields=*,squads.squad_id.name,squads.squad_id.cohort,squads.squad_id.tribe.name&filter[squads][squad_id][cohort][_eq]=2425&filter[squads][squad_id][tribe][name][_eq]=FDND%20Jaar%201')
    const membersData = await membersResponse.json();

    console.log(membersData)
    console.log("bliep");
    return {members: membersData.data}
}