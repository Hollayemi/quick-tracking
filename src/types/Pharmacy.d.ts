export interface Pharmacy {
    pharmacyName: string;
    address: string;
    city: string;
    phoneNumber: string;
    registeredStatus: "Registered" | "Unregistered" | "Unknown";
    acceptsNHIS: "Yes" | "No" | "Confirm";
    openingTime: string;
    closingTime: string;
    longitude?: number;
    latitude?: number;
    collectedBy?: string;
    dateCollected: string;
}
//# sourceMappingURL=Pharmacy.d.ts.map