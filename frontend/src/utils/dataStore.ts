export const dataStore = {
  getServices: () => JSON.parse(localStorage.getItem('services') || '[{"id":1,"name":"General Car Service","description":"Complete car checkup","priceRange":"₹1,500 - ₹3,000","duration":"2-4 hours"},{"id":2,"name":"Engine Repair","description":"Expert engine diagnostics","priceRange":"₹3,000 - ₹15,000","duration":"4-8 hours"}]'),
  setServices: (services: any[]) => localStorage.setItem('services', JSON.stringify(services)),
  
  getTeam: () => JSON.parse(localStorage.getItem('team') || '[]'),
  setTeam: (team: any[]) => localStorage.setItem('team', JSON.stringify(team)),
  
  getFAQ: () => JSON.parse(localStorage.getItem('faq') || '[]'),
  setFAQ: (faq: any[]) => localStorage.setItem('faq', JSON.stringify(faq)),
  
  getContact: () => JSON.parse(localStorage.getItem('contact') || '{"phone":"+91 98765 43210","email":"info@autocareranchi.com","address":"123 Main Road, Ranchi"}'),
  setContact: (contact: any) => localStorage.setItem('contact', JSON.stringify(contact))
};