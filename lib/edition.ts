import "server-only"
import { generateEdition, getEditionDate } from "./videos"

export async function generateDailyEdition(){
    const date = getEditionDate();

    await generateEdition("featured", 3, date);
    await generateEdition("sports", 1, date);
    await generateEdition("tech", 1, date);
    await generateEdition("culture", 1, date);

    console.log(`Edition generated for ${date}`);
}