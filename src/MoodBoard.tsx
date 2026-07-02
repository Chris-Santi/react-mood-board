import { MoodBoardItem } from "./MoodBoardItem";

export function MoodBoard() {
  return (
    <div>
      <h1 className="mood-board-heading">Destination Mood Board</h1>

      <div className="mood-board">
        <MoodBoardItem
          color="#C58B00"
          image="https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg"
          description="A peaceful path into nature"
        />

        <MoodBoardItem
          color="#a8dadc"
          image="https://cdn.freecodecamp.org/curriculum/labs/shore.jpg"
          description="Calm ocean shoreline vibes"
        />

        <MoodBoardItem
          color="#ffb703"
          image="https://cdn.freecodecamp.org/curriculum/labs/santorini.jpg"
          description="Sunny Santorini escape"
        />
      </div>
    </div>
  );
}