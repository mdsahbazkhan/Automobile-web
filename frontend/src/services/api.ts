const API_BASE_URL = 'http://localhost:5000/api';

class ApiService {
  // Services
  async getServices() {
    const response = await fetch(`${API_BASE_URL}/services`);
    return response.json();
  }

  async createService(service: any) {
    const response = await fetch(`${API_BASE_URL}/services`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(service)
    });
    return response.json();
  }

  async updateService(id: string, service: any) {
    const response = await fetch(`${API_BASE_URL}/services/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(service)
    });
    return response.json();
  }

  async deleteService(id: string) {
    const response = await fetch(`${API_BASE_URL}/services/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  // Team
  async getTeam() {
    const response = await fetch(`${API_BASE_URL}/team`);
    return response.json();
  }

  async createTeamMember(member: any) {
    const response = await fetch(`${API_BASE_URL}/team`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(member)
    });
    return response.json();
  }

  async updateTeamMember(id: string, member: any) {
    const response = await fetch(`${API_BASE_URL}/team/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(member)
    });
    return response.json();
  }

  async deleteTeamMember(id: string) {
    const response = await fetch(`${API_BASE_URL}/team/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  // Gallery
  async getGallery() {
    const response = await fetch(`${API_BASE_URL}/gallery`);
    return response.json();
  }

  async createGalleryImage(image: any) {
    const response = await fetch(`${API_BASE_URL}/gallery`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(image)
    });
    return response.json();
  }

  async deleteGalleryImage(id: string) {
    const response = await fetch(`${API_BASE_URL}/gallery/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  // FAQ
  async getFAQ() {
    const response = await fetch(`${API_BASE_URL}/faq`);
    return response.json();
  }

  async createFAQ(faq: any) {
    const response = await fetch(`${API_BASE_URL}/faq`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(faq)
    });
    return response.json();
  }

  async updateFAQ(id: string, faq: any) {
    const response = await fetch(`${API_BASE_URL}/faq/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(faq)
    });
    return response.json();
  }

  async deleteFAQ(id: string) {
    const response = await fetch(`${API_BASE_URL}/faq/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  // Brands
  async getBrands() {
    const response = await fetch(`${API_BASE_URL}/brands`);
    return response.json();
  }

  async createBrand(brand: any) {
    const response = await fetch(`${API_BASE_URL}/brands`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(brand)
    });
    return response.json();
  }

  async updateBrand(id: string, brand: any) {
    const response = await fetch(`${API_BASE_URL}/brands/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(brand)
    });
    return response.json();
  }

  async deleteBrand(id: string) {
    const response = await fetch(`${API_BASE_URL}/brands/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  // Videos
  async getVideos() {
    const response = await fetch(`${API_BASE_URL}/videos`);
    return response.json();
  }

  async createVideo(video: any) {
    const response = await fetch(`${API_BASE_URL}/videos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(video)
    });
    return response.json();
  }

  async deleteVideo(id: string) {
    const response = await fetch(`${API_BASE_URL}/videos/${id}`, {
      method: 'DELETE'
    });
    return response.json();
  }

  // Google Reviews
  async getGoogleReviews() {
    const response = await fetch(`${API_BASE_URL}/google-reviews`);
    return response.json();
  }

  // Contact
  async getContact() {
    const response = await fetch(`${API_BASE_URL}/contact`);
    return response.json();
  }

  async updateContact(contact: any) {
    const response = await fetch(`${API_BASE_URL}/contact`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(contact)
    });
    return response.json();
  }
}

export default new ApiService();