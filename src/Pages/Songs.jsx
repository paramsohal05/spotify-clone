import Container from "../components/Container";
import Heading from "../components/Heading";
import { songsData } from "../assets/songsData";
import SongCard from "../components/SongCard";

const Songs = () => {
  return (
    <Container>
      <div className="flex flex-col gap-2">
        <Heading title="Trending Songs" className={"hover:no-underline"} />
        <div className="grid grid-cols-4 gap-4">
          {songsData?.map((song) => (
            <SongCard key={song?.id} song={song} />
          ))}
        </div>
      </div>
    </Container>
  );
};

export default Songs;
