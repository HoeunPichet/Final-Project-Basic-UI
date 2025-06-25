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
    landscapeLink: {
      images? : []
    },
    description: string,
    isApproved: boolean,
    schedule: [
      {
        scheduleId: string,
        dayOfWeek: string,
        "openingTime": {
          "hour": 0,
          "minute": 0,
          "second": 0,
          "nano": 0
        },
        "closingTime": {
          "hour": 0,
          "minute": 0,
          "second": 0,
          "nano": 0
        },
        "dayOff": true,
        "createdAt": "2025-06-16T19:16:37.805Z",
        "updatedAt": "2025-06-16T19:16:37.805Z"
      }
    ],
    totalArtifact:string | null;
    totalZone:string | null
    createdAt:  string,
    updatedAt: string
};
