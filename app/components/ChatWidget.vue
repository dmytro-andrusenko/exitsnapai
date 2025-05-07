<template>
	<div class="fixed bottom-4 right-6 md:bottom-8 md:right-8 z-50">
		<div
			class="bg-white border-2 border-black border-shadow-primary w-200 absolute bottom-24 right-0 xs:bottom-24 ques-drop-up"
			:class="{ 'invisible': !isOpen, 'visible': isOpen }"
		>
			<a href="/#faq" class="flex items-center hover:bg-gray-100 cursor-pointer relative px-4 py-4">
				<svg width="17" height="16" viewbox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg" class="mr-4">
					<path d="M8 0C3.58862 0 0 3.58862 0 8C0 12.4114 3.58862 16 8 16C12.4114 16 16 12.4114 16 8C16 3.58862 12.4114 0 8 0Z" fill="#000000" class="fill-dark-on-h"></path>
					<path d="M7.99963 13C7.63159 13 7.33301 12.7014 7.33301 12.3334C7.33301 11.9653 7.63159 11.6667 7.99963 11.6667C8.36768 11.6667 8.66626 11.9653 8.66626 12.3334C8.66626 12.7014 8.36768 13 7.99963 13Z" fill="white"></path>
					<path d="M9.0553 8.76135C8.81934 8.87 8.66663 9.10803 8.66663 9.36743V9.66675C8.66663 10.0347 8.36865 10.3334 8 10.3334C7.63135 10.3334 7.33337 10.0347 7.33337 9.66675V9.36743C7.33337 8.58936 7.79065 7.8761 8.4967 7.55005C9.17603 7.23743 9.66663 6.40735 9.66663 6C9.66663 5.08142 8.91931 4.33337 8 4.33337C7.08069 4.33337 6.33337 5.08142 6.33337 6C6.33337 6.36804 6.03528 6.66675 5.66663 6.66675C5.29797 6.66675 5 6.36804 5 6C5 4.34607 6.34595 3 8 3C9.65405 3 11 4.34607 11 6C11 6.90076 10.2186 8.22473 9.0553 8.76135Z" fill="white"></path>
				</svg>
				<span class="text-16 font-special-gothic text-black">FAQ</span>
			</a>
			<a rel="nofollow noopener noreferrer" target="_blank" href="/#faq" class="flex items-center hover:bg-gray-100 cursor-pointer relative px-4 py-4">
				<svg width="17" height="20" viewbox="0 0 12 20" fill="none" xmlns="http://www.w3.org/2000/svg" class="mr-4">
					<path d="M11.1486 7.78517C11.0336 7.60642 10.8361 7.50017 10.6249 7.50017H6.24992V0.625264C6.24992 0.330268 6.04368 0.0752718 5.75493 0.0140226C5.46118 -0.0484765 5.17369 0.102771 5.05369 0.371518L0.0537577 11.6214C-0.0324911 11.8139 -0.0137412 12.0389 0.101257 12.2151C0.216256 12.3926 0.413753 12.5001 0.625 12.5001H4.99994V19.375C4.99994 19.67 5.20619 19.925 5.49493 19.9862C5.53868 19.995 5.58243 20 5.62493 20C5.86743 20 6.09368 19.8587 6.19617 19.6288L11.1961 8.37891C11.2811 8.18516 11.2649 7.96266 11.1486 7.78517Z" fill="#000000" class="fill-dark-on-h"></path>
				</svg>
				<span class="text-16 font-special-gothic text-black">Feature Requests</span>
			</a>
			<a target="_blank" href="/#faq" class="flex items-center hover:bg-gray-100 cursor-pointer relative px-4 py-4">
				<svg width="20" height="20" viewbox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" class="mr-4">
					<path d="M17.5006 4.16667C16.5756 3.875 15.559 3.75 14.584 3.75C12.959 3.75 11.209 4.08333 10.0007 5C8.79232 4.08333 7.04232 3.75 5.41732 3.75C3.79232 3.75 2.04232 4.08333 0.833984 5V17.9167C2.04232 17 3.79232 16.6667 5.41732 16.6667C7.04232 16.6667 8.79232 17 10.0007 17.9167C11.209 17 12.959 16.6667 14.584 16.6667C15.559 16.6667 16.5756 16.7917 17.5006 17.0833C18.1256 17.2917 18.6673 17.5417 19.1673 17.9167V5C18.6673 4.625 18.1256 4.375 17.5006 4.16667ZM17.5006 15.4167C16.584 15.125 15.584 15 14.584 15C13.1673 15 11.1257 15.5417 10.0007 16.25V6.66667C11.1257 5.95833 13.1673 5.41667 14.584 5.41667C15.584 5.41667 16.584 5.54167 17.5006 5.83333V15.4167Z" fill="#000000" class="fill-dark-on-h"></path>
					<path d="M14.584 8.75C15.3173 8.75 16.0256 8.825 16.6673 8.96667V7.7C16.009 7.575 15.3006 7.5 14.584 7.5C13.1673 7.5 11.884 7.74167 10.834 8.19167V9.575C11.7757 9.04167 13.084 8.75 14.584 8.75Z" fill="#000000" class="fill-dark-on-h"></path>
					<path d="M10.834 10.4085V11.7918C11.7757 11.2585 13.084 10.9668 14.584 10.9668C15.3173 10.9668 16.0256 11.0418 16.6673 11.1835V9.9168C16.009 9.7918 15.3006 9.7168 14.584 9.7168C13.1673 9.7168 11.884 9.9668 10.834 10.4085Z" fill="#000000" class="fill-dark-on-h"></path>
					<path d="M14.584 11.9414C13.1673 11.9414 11.884 12.1831 10.834 12.6331V14.0164C11.7757 13.4831 13.084 13.1914 14.584 13.1914C15.3173 13.1914 16.0256 13.2664 16.6673 13.4081V12.1414C16.009 12.0081 15.3006 11.9414 14.584 11.9414Z" fill="#000000" class="fill-dark-on-h"></path>
				</svg>
				<span class="text-16 font-special-gothic text-black">Help Center</span>
			</a>
			<a href="mailto:support@exitsnapai.com" class="flex items-center hover:bg-gray-100 cursor-pointer relative px-4 py-4">
				<svg fill="#000000" width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg" class="mr-4"><path d="M22,5V9L12,13,2,9V5A1,1,0,0,1,3,4H21A1,1,0,0,1,22,5ZM2,11.154V19a1,1,0,0,0,1,1H21a1,1,0,0,0,1-1V11.154l-10,4Z"/></svg>
				<span class="text-16 font-special-gothic text-black">Contact Us</span>
			</a>
		</div>
		<div
			class="cursor-pointer bg-black flex justify-center items-center w-16 h-16 rounded-full shadow-lg hover:scale-110 transition-transform duration-200"
			@click="toggleChat"
		>
			<span class="text-white text-2xl">💬</span>
		</div>
	</div>
</template>

<script>
export default {
	name: 'ChatWidget',
	data() {
		return {
			isOpen: false
		}
	},
	methods: {
		toggleChat() {
			this.isOpen = !this.isOpen
		}
	}
}
</script>

<style scoped>
.ques-drop-up {
	animation: dropUp 0.3s ease-out;
}

@keyframes dropUp {
	0% {
		transform: translateY(100%);
		opacity: 0;
	}
	100% {
		transform: translateY(0);
		opacity: 1;
	}
}

.w-200 {
	width: 200px;
}
</style>