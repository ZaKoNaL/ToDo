export type TTask = {
    id: string;
    text: string;
    position?: number;
};

export type TCard = {
    id: string;
    title: string;
    tasks: TTask[];
}