import { useState } from "react";

type skillCardProps = {
  name: string;
};

const SkillCard = ({ name }: skillCardProps) => {
  const [liked, setLiked] = useState(false);
  const likes = liked ? 1 : 0;

  return (
    <section>
      <section className="feature-card island-shell rounded-3xl p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4 ">
          <div className="space-y-2">
            {" "}
            <p className="island-kicker ">skill</p>
            <p className = "island-kicker font-bold text-2xl">{name}</p>
            <p className="text-sm text-amber-300 ">
              {likes} {likes === 1 ? "like" : "likes"}
            </p>
          </div>
        </div>

        <button className="island-button w-12  h-10  rounded-md mt-6 bg-teal-700 " onClick={() => setLiked((current) => !current)} type="button ">
          Like
        </button>
      </section>
    </section>
  );
};

export default SkillCard;
