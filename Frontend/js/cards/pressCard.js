export function createPressCard(item, isHome) {

const card = document.createElement("div");

card.className = isHome
? "bg-white rounded-2xl shadow-card-light hover:shadow-card-light-hover overflow-hidden transition transform hover:-translate-y-2 group"
: "bg-gradient-to-br from-gray-900 to-gray-800 text-white rounded-2xl shadow-card-dark hover:shadow-card-dark-hover overflow-hidden transition transform hover:-translate-y-2 group";

card.innerHTML = `

<div class="h-48 overflow-hidden">

<img src="${item.image || 'https://picsum.photos/600/400'}"
class="w-full h-full object-cover group-hover:scale-110 transition duration-500">

</div>

<div class="p-6">

<div class="flex items-center justify-between mb-4">

<span class="text-xs font-semibold px-3 py-1 rounded-full
${isHome ? 'bg-blue-100 text-blue-700' : 'bg-blue-500/20 text-blue-300'}">
${item.category || "Announcement"}
</span>

<span class="text-sm ${isHome ? 'text-gray-400' : 'text-gray-400'}">
${item.date}
</span>

</div>

<h3 class="text-xl font-semibold mb-3
${isHome ? 'text-gray-900 group-hover:text-blue-600' : 'text-white group-hover:text-blue-400'} transition">
${item.title}
</h3>

<p class="text-sm mb-6
${isHome ? 'text-gray-600' : 'text-gray-300'}">
${item.description}
</p>

<a href="press.html"
class="font-semibold text-sm
${isHome ? 'text-blue-600 hover:text-blue-800' : 'text-blue-400 hover:text-blue-300'} transition">
Read More →
</a>

</div>
`;

return card;

}