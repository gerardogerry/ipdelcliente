export class ApiService {
    constructor() {
        this.API_KEY = "c5fb4bbc5eff449fac09e2adab950479";
    }

    async getIP() {
        const res = await fetch("https://api.ipify.org?format=json");
        return await res.json();
    }

    async getGeo(ip) {
        const res = await fetch(`https://api.ipgeolocation.io/v3/ipgeo?apiKey=${this.API_KEY}&ip=${ip}`);
        return await res.json();
    }
}