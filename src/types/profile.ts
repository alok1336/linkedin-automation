export interface Profile {
name: string;
headline: string;
location: string;
}

export interface ProcessedProfile extends Profile {
linkedinUrl: string;
note: string;
status: string;
}
