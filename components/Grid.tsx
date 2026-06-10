import { gridItems } from "@/data";
import { BentoGrid, BentoGridItem } from "./ui/BentoGrid";

/**
 * About section: bento-style grid of cards from data/gridItems.
 * Each cell can show images, globe, tech stack, or copy-email CTA.
 */
const Grid = () => {
  return (
    <section data-section="about">
      <h1 className="heading pt-20">
        About <span className="text-purple">Burhan</span>
      </h1>
      <BentoGrid className="w-full py-20">
        {gridItems.map((item, i) => (
          <BentoGridItem
            id={item.id}
            key={i}
            title={item.title}
            description={item.description}
            // remove icon prop
            // remove original classname condition
            className={item.className}
            style={{ animationDelay: `${i * 90}ms` }}
            img={item.img}
            imgClassName={item.imgClassName}
            titleClassName={item.titleClassName}
            spareImg={item.spareImg}
          />
        ))}
      </BentoGrid>
    </section>
  );
};

export default Grid;
