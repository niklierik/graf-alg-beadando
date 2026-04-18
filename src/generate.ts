import lodash from "lodash";
import type { Student } from "./models/student.ts";
import type { University } from "./models/university.ts";
import { writeFile } from "fs/promises";
import { faker } from "@faker-js/faker/locale/hu";

// I picked the numbers randomly
const universities: University[] = [
  {
    id: "szte",
    capacity: 1000,
    name: "Szegedi Tudományegyetem",
  },
  {
    id: "elte",
    name: "Eötvös Loránd Tudományegyetem",
    capacity: 500,
  },
  {
    id: "bme",
    name: "Budapesti Műszaki és Gazdaságtudományi Egyetem",
    capacity: 650,
  },
  {
    id: "pte",
    name: "Pécsi Tudományegyetem",
    capacity: 250,
  },
  {
    id: "se",
    name: "Semmelweis Egyetem",
    capacity: 750,
  },
];

function randomPreference(): string[] {
  const ids = universities.map((u) => u.id);
  return lodash.shuffle(ids);
}

async function main(): Promise<void> {
  const universityJson = JSON.stringify(universities);
  await writeFile("universities.json", universityJson, "utf-8");

  const numberOfCapacity = lodash.sum(universities.map((u) => u.capacity));
  const numberOfStudents = Math.floor(numberOfCapacity * 1.2);

  const students: Student[] = Array.from(
    { length: numberOfStudents },
    (_, id) => ({
      id,
      name: `${faker.person.firstName()} ${faker.person.lastName()}`,
      preference: randomPreference(),
      score: faker.number.int({ min: 280, max: 500 }),
    })
  );

  const studentsJson = JSON.stringify(students);
  await writeFile("students.json", studentsJson, "utf-8");
}

await main();
