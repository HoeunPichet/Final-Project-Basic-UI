export type ProfileMuseumProps = {
    museumId: string;
    appUserRegister: {
      userId: string,
      email:  string,
      role: string,
      isVerified: boolean,
      createdAt: string,
      updatedAt : string
    },
    museumCategory: string | null,
    name: string,
    address: string,
    contactNumber: string | null,
    lat: number,
    lng: number,
    logoLink: string | null,
    bannerLink: string | null,
    landscapeLink: [],
    description: string,
    isApproved: boolean,
    schedule: [],
    createdAt:  string,
    updatedAt: string
};
