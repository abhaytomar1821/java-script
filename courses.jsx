import Card from "./card";

const Courses = () => {
  const data = [
    {
      titles: "Introduction to HTML",
      description: "Learn the basics of HTML and how to structure web pages.",
      image: "https://www.ionos.ca/digitalguide/fileadmin/_processed_/0/d/csm_html-tagst_b3a4c47b7f.webp",
    },
    {
      titles: "Learn CSS",
      description: "Style your webpages with CSS.",
      image: "https://th.bing.com/th/id/OIP.T47rl_jS5xYynuIIoDsE9AHaD4?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
    },
    {
      titles: "Start with React",
      description: "React is a JavaScript Library.",
      image:
        "https://tse3.mm.bing.net/th/id/OIP.vGoNppyQ3caMnDykdbq56gHaEO?rs=1&pid=ImgDetMain&o=7&rm=3",
    },
  ];

  return (
    <>
      <div className="courses">
        {data.map((item, index) => (
          <Card
            key={index}
            title={item.titles}
            description={item.description}
            image={item.image}
          />
        ))}
      </div>
    </>
  );
};

export default Courses;