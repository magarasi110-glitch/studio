
'use server';

export type ProduceDataItem = {
    id: string;
    name: string;
    price: number;
    unit: string;
};

const produceData: ProduceDataItem[] = [
    { id: "produce-tomato", name: "Tomato", price: 25, unit: "kg" },
    { id: "produce-onion", name: "Onion", price: 30, unit: "kg" },
    { id: "produce-rice", name: "Paddy", price: 2200, unit: "quintal" },
    { id: "produce-mango", name: "Mango", price: 80, unit: "kg" },
    { id: "produce-banana", name: "Banana", price: 40, unit: "dozen" },
    { id: "produce-chilli", name: "Chilli", price: 90, unit: "kg" },
];

export async function getProduceData(): Promise<ProduceDataItem[]> {
    // In a real application, this would fetch data from an API or database.
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(produceData);
        }, 500); // Simulate network delay
    });
}
