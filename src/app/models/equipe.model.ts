
export interface Equipe {
    id: number;
    slug: string;
    nom: string;
    profession: string;
    photo: string;
    informations: {
        presentation: {
            titre: string;
            description: string;
            specialites: string[];
        };
        tarifsEtRemboursement: {
            titre: string;
            description: string;
            tarifs: {
                type: string;
                prix: string;
            }[];
            remboursement: string;
        };
        moyensDePaiement: {
            titre: string;
            moyens: string[];
        };
        horaires: {
            titre: string;
            disponibilites: {
                jour: string;
                plageHoraire: string;
            }[];
        };
        coordonnees: {
            titre: string;
            adresse?: string;
            telephone?: string;
            email?: string;
            doctolib?: string;
        };
        formations: {
            titre: string;
            diplomes: {
                annee: string;
                description: string;
            }[];
        };
        experience: {
            titre: string;
            parcours: {
                annee: string;
                description: string;
            }[];
        };
        informationsLegales: {
            titre: string;
            numeroRPPS: string;
            statut: string;
        };
    };
}

export interface EquipeResponse {
    equipe: Equipe[];
}
