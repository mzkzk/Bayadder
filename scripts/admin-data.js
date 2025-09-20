(function(){
	// Shared admin/data helpers used by index.html and admin.html
	const STORAGE_KEY = 'adminData';
	const PASS_KEY = 'adminPassHash';

	// default dataset (trimmed; keep parity with pages)
	function defaultData() {
		return {
			sections: [
				{
					id: 'fertilizers',
					title: 'Fertilizers & Nutrients',
					description: 'Natural nutrients and fertilizers for healthy soil and plants',
					image: 'images/fertilizers/fertilierss.jpeg',
					categories: [
						{
							id: 'bavaria',
							title: 'Bavaria',
							description: 'Premium Bavaria fertilizers',
							image: 'images/fertilizers/Bavaria/Bavaria-1.jpeg',
							products: [
								{ title: 'Bavaria 20.20.20', image: 'images/fertilizers/Bavaria/Bavaria-1.jpeg' },
								{ title: 'Bavaria 20.8.40', image: 'images/fertilizers/Bavaria/Bavaria-2.jpg' }
							]
						},
						{
							id: 'seaweeds',
							title: 'Seaweeds',
							description: 'Seaweed-based growth stimulants',
							image: 'images/fertilizers/Nutrients/Seaweeds/Seaweeds-1.jpg',
							products: [
								{ title: 'Bayadder600', image: 'images/fertilizers/Nutrients/Seaweeds/Seaweeds-1.jpg' }
							]
						},
						{
							id: 'amino',
							title: 'Amino Acids',
							description: 'Essential amino acids for plant development',
							image: 'images/fertilizers/Nutrients/Amino Acids/Amino-1.jpeg',
							products: [
								{ title: '2P Amino', image: 'images/fertilizers/Nutrients/Amino Acids/Amino-1.jpeg' }
							]
						},
						{
							id: 'kelpak',
							title: 'Kelpak',
							description: 'Natural kelp extract for plant vitality',
							image: 'images/fertilizers/Nutrients/Kelpak/Kelpak1L.jpg',
							products: [
								{ title: 'Kelpak 1L', image: 'images/fertilizers/Nutrients/Kelpak/Kelpak1L.jpg' },
								{ title: 'Kelpak 5L', image: 'images/fertilizers/Nutrients/Kelpak/Kelpak-5L.jpeg' }
							]
						}
					]
				},
				{
					id: 'pesticides',
					title: 'Pesticides & Crop Protection',
					description: 'Effective solutions for pest and disease control',
					image: 'images/pesticits/pesticits.jpeg',
					categories: [
						{
							id: 'insecticides',
							title: 'Insecticides',
							description: 'Targeted insect control',
							image: 'images/pesticits/Insecticides/King Chim.jpg',
							products: [
								{ title: 'King Chim', image: 'images/pesticits/Insecticides/King Chim.jpg' },
								{ title: 'Brituo', image: 'images/pesticits/Insecticides/Brituo.jpg' },
								{ title: 'Tachtic', image: 'images/pesticits/Insecticides/Tachtic.jpg' },
								{ title: 'Flax', image: 'images/pesticits/Insecticides/Flax.jpg' },
								{ title: 'Ironic Oil 1L', image: 'images/pesticits/Insecticides/IR-OIL.jpg' }
							]
						},
						{
							id: 'fungicides',
							title: 'Fungicides',
							description: 'Effective fungus protection',
							image: 'images/pesticits/Fungicides/VitaForm.jpg',
							products: [
								{ title: 'VitaForm', image: 'images/pesticits/Fungicides/VitaForm.jpg' },
								{ title: 'Magico', image: 'images/pesticits/Magico.jpeg' }
							]
						},
						{
							id: 'nematicides',
							title: 'Nematicides',
							description: 'Soil pest control',
							image: 'images/pesticits/Nematicides/Mocazad.jpg',
							products: [
								{ title: 'Mocazad', image: 'images/pesticits/Nematicides/Mocazad.jpg' }
							]
						}
					]
				},
				{
					id: 'seeds',
					title: 'Quality Seeds',
					description: 'High-yield, disease-resistant varieties',
					image: 'images/seeds/seeds.jpeg',
					categories: [
						{
							id: 'onions',
							title: 'Onions',
							description: 'High germination onion seeds',
							image: 'images/seeds/Onion/onion1.jpg',
							products: [
								{ title: 'Barakat Onion Seeds', image: 'images/seeds/Onion/onion1.jpg' },
								{ title: 'Borhan Onion Seeds', image: 'images/seeds/Onion/Borhan-ON.jpg' },
								{ title: 'Plus Onion Seeds', image: 'images/seeds/Onion/Plus.jpg' },
								{ title: 'Howari Onion Seeds', image: 'images/seeds/Onion/Howari.jpg' },
								{ title: 'Bello Onion Seeds', image: 'images/seeds/Onion/Bello.jpg' }
							]
						},
						{
							id: 'peas',
							title: 'Peas',
							description: 'Sweet pods, high germination',
							image: 'images/seeds/Peas/Afnan Pea.jpg',
							products: [
								{ title: 'Afnan Pea Seeds', image: 'images/seeds/Peas/Afnan Pea.jpg' },
								{ title: 'Matilda Pea Seeds', image: 'images/seeds/Peas/peas-2.jpg' }
							]
						},
						{
							id: 'cucumbers',
							title: 'Cucumbers',
							description: 'High quality cucumber seeds',
							image: 'images/seeds/Cucumber/Fawaz 4002.jpg',
							products: [
								{ title: 'Fawaz 4002', image: 'images/seeds/Cucumber/Fawaz 4002.jpg' },
								{ title: '100 Cucumber Seeds', image: 'images/seeds/cucumber-2.jpg' },
								{ title: 'Prince', image: 'images/seeds/cucumber-3.jpg' },
								{ title: 'Bebars', image: 'images/seeds/Cucumber/Bebars.jpg' },
								{ title: 'Mohanned', image: 'images/seeds/Cucumber/Mohanned.jpg' },
								{ title: 'Hisham', image: 'images/seeds/cucumber-6.jpg' }
							]
						},
						{
							id: 'eggplants',
							title: 'Eggplants',
							description: 'Glossy, deep purple varieties',
							image: 'images/seeds/eggplant-1.jpg',
							products: [
								{ title: 'Jamal Eggplant Seeds', image: 'images/seeds/eggplant-1.jpg' }
							]
						},
						{
							id: 'watermelons',
							title: 'Watermelons',
							description: 'Juicy, sweet flesh',
							image: 'images/seeds/WaterMelon/Hind.jpg',
							products: [
								{ title: 'Hind Watermelon Seeds', image: 'images/seeds/WaterMelon/Hind.jpg' }
							]
						},
						{
							id: 'melons',
							title: 'Melons',
							description: 'Sweet, fragrant melons',
							image: 'images/seeds/Melon/Borhan.jpg',
							products: [
								{ title: 'Borhan Melon Seeds', image: 'images/seeds/Melon/Borhan.jpg' },
								{ title: 'Yellow Kanari (Wifak)', image: 'images/seeds/Melon/Wifak.jpg' }
							]
						},
						{
							id: 'tomatoes',
							title: 'Tomatoes',
							description: 'High-yield tomato seeds',
							image: 'images/seeds/Tomatoes/Mancera.jpg',
							products: [
								{ title: 'Mancera Tomato Seeds', image: 'images/seeds/Tomatoes/Mancera.jpg' }
							]
						},
						{
							id: 'lettuce',
							title: 'Lettuce',
							description: 'Crisp, high-quality lettuce seeds',
							image: 'images/seeds/Lettuce/SunLine.jpg',
							products: [
								{ title: 'SunLine Lettuce Seeds', image: 'images/seeds/Lettuce/SunLine.jpg' }
							]
						},
						{
							id: 'peppers',
							title: 'Peppers',
							description: 'Sweet and hot pepper varieties',
							image: 'images/seeds/Peppers/Express.jpg',
							products: [
								{ title: 'Express Bell Pepper Seeds', image: 'images/seeds/Peppers/Express.jpg' },
								{ title: 'Super Misrati Pepper Seeds', image: 'images/seeds/Peppers/Super Mistrati.jpg' },
								{ title: 'Makhzum Pepper Seeds', image: 'images/seeds/Peppers/Makhzum.jpg' }
							]
						},
						{
							id: 'cauliflower',
							title: 'Cauliflower',
							description: 'High yield cauliflower seeds',
							image: 'images/seeds/Cauliflower/Fujiyama.jpg',
							products: [
								{ title: 'Pudils Cauliflower Seeds', image: 'images/seeds/cauliflower-1.jpg' },
								{ title: 'FujiYama Cauliflower Seeds', image: 'images/seeds/Cauliflower/Fujiyama.jpg' },
								{ title: 'Kinda Cauliflower Seeds', image: 'images/seeds/Cauliflower/Kinda.jpg' },
								{ title: 'KingStar Cauliflower Seeds', image: 'images/seeds/Cauliflower/KingStar.jpg' }
							]
						}
					]
				}
			]
		};
	}

	// migration from old shape -> new sections structure
	function migrateOldStructureIfNeeded(data) {
		if (!data || !Array.isArray(data.sections) || data.sections.length === 0) return { data, migrated: false };
		if (data.sections.length === 1 && data.sections[0].id && data.sections[0].id.toLowerCase() === 'products' && Array.isArray(data.sections[0].categories) && data.sections[0].categories.length > 0) {
			const oldCats = data.sections[0].categories;
			const newSections = oldCats.map(cat => {
				const defaultSubCatId = (cat.id ? String(cat.id) : String(cat.title || 'default')).toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9\-]/g,'') + '-items';
				return {
					id: String(cat.id || cat.title || '').toLowerCase().replace(/\s+/g,'-').replace(/[^a-z0-9\-]/g,'') || defaultSubCatId.replace('-items',''),
					title: cat.title || cat.id || '',
					description: cat.description || '',
					image: cat.image || '',
					categories: [
						{
							id: defaultSubCatId,
							title: cat.title || 'General',
							description: cat.description || '',
							image: cat.image || '',
							products: Array.isArray(cat.products) ? cat.products.slice() : []
						}
					]
				};
			});
			return { data: { sections: newSections }, migrated: true };
		}
		return { data, migrated: false };
	}

	function getData() {
		try {
			const raw = localStorage.getItem(STORAGE_KEY);
			if (!raw) {
				const d = defaultData();
				localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
				return d;
			}
			let parsed = JSON.parse(raw);
			const migrated = migrateOldStructureIfNeeded(parsed);
			if (migrated.migrated) {
				localStorage.setItem(STORAGE_KEY, JSON.stringify(migrated.data));
				return migrated.data;
			}
			return parsed;
		} catch (e) {
			const d = defaultData();
			localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
			return d;
		}
	}

	function setData(d) {
		localStorage.setItem(STORAGE_KEY, JSON.stringify(d));
	}

	// --- password helpers using SHA-256 (Web Crypto) ---
	async function hashPassword(password) {
		const enc = new TextEncoder().encode(String(password));
		const buf = await crypto.subtle.digest('SHA-256', enc);
		// convert to hex
		const h = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2,'0')).join('');
		return h;
	}

	async function ensureDefaultPassword() {
		if (!localStorage.getItem(PASS_KEY)) {
			const h = await hashPassword('admin123'); // default password
			localStorage.setItem(PASS_KEY, h);
		}
	}

	async function verifyAdminPassword(password) {
		await ensureDefaultPassword();
		const stored = localStorage.getItem(PASS_KEY) || '';
		const h = await hashPassword(password || '');
		return h === stored;
	}

	async function setAdminPassword(newPassword) {
		const h = await hashPassword(newPassword || '');
		localStorage.setItem(PASS_KEY, h);
	}

	// expose API
	window.AdminData = {
		STORAGE_KEY,
		getData,
		setData,
		migrateOldStructureIfNeeded,
		defaultData,
		ensureDefaultPassword,
		verifyAdminPassword,
		setAdminPassword
	};
})();
