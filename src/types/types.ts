export type TTask = {
    id: string;
    text: string;
};

export type TCard = {
    id: string;
    title: string;
    tasks: TTask[]
}