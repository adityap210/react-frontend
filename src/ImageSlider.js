import { useEffect, useState } from "react";

const data = [
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcREqRp5pzb59rEoOn3Z53TmEPbqzHvqf3wj5g&s",
  "https://i0.wp.com/picjumbo.com/wp-content/uploads/sunset-wallpaper-free-image.jpeg?w=2210&quality=70",
  "https://cdn.pixabay.com/photo/2018/01/14/23/12/nature-3082832_1280.jpg",
  "https://www.skyweaver.net/images/media/wallpapers/wallpaper1.jpg",
  "https://lifencolors.in/cdn/shop/files/gulbiya-pink-chinoiserie-wallpaper.webp?v=1753624254&width=320",
];

const ImageSlider = () => {
  const [activeImageIndx, setActiveImageIndx] = useState(0);

  const handlePreviousClick = () => {
    if (activeImageIndx === 0) setActiveImageIndx(data.length - 1);
    else setActiveImageIndx(activeImageIndx - 1);
  };

  const handleNextClick = () => {
    setActiveImageIndx((activeImageIndx + 1) % data.length);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      handleNextClick();
    }, 5000);

    return () => {
      clearTimeout(timer);
    };
  }, [activeImageIndx]);

  return (
    <div className="flex justify-center">
      <button className="font-bold m-10 p-4" onClick={handlePreviousClick}>
        Previous
      </button>
      {data.map((url, i) => (
        <img
          key={url}
          src={url}
          alt="Images "
          className={
            "w-[700px] h-[500px] object-contain " +
            (activeImageIndx === i ? "block" : "hidden")
          }
        />
      ))}

      <button className="font-bold m-10 p-4" onClick={handleNextClick}>
        Next
      </button>
    </div>
  );
};

export default ImageSlider;