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
    museumCategory: {
      museumCategoryId: string,
      name: string
    }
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
    totalArtifact:string | null;
    totalZone:string | null
    createdAt:  string,
    updatedAt: string
};
