import React from "react";

const HeroSection = ({
  imageUrl,
  title,
  description,
  altText = "Image d'en-tête",
  overlayOpacity = 40,
  height = "h-64",
}) => {
  return (
    <section className="relative">
      <img
        src={imageUrl}
        alt={altText}
        className={`w-full ${height} object-cover`}
      />
      <div
        className={`absolute inset-0 bg-black bg-opacity-${overlayOpacity} flex flex-col justify-center items-center`}
      >
        <h1 className="text-2xl md:text-3xl font-bold text-white">{title}</h1>
        <p className="text-white font-semibold text-sm md:text-base mt-2 text-center px-4">
          {description}
        </p>
      </div>
    </section>
  );
};

// Utilisation pour la page d'inscription
export const HeroInscription = () => {
  return (
    <div className="relative h-70 bg-[url('/image/hero.jpg')] bg-cover bg-center bg-no-repeat">
      <div className="absolute w-full h-full bg-black opacity-40"></div>
      <div className="absolute text-white text-center flex flex-col justify-center items-center gap-5" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}>
        <h1 className=" font-bold text-2xl">Inscription</h1>
        <p className="text-lg">Rejoignez la communauté SuperCouture et transformez votre atelier</p>
      </div>
    </div>
    // <HeroSection
    //   imageUrl="/image/hero.jpg"
    //   title="Inscription"
    //   description="Rejoignez la communauté SuperCouture et transformez votre atelier"
    //   altText="Atelier couture"
    // />
  );
};

// Utilisation pour la page de connexion
export const HeroConnexion = () => {
    return (
    <div className="relative h-70 bg-[url('/image/hero.jpg')] bg-cover bg-center bg-no-repeat">
      <div className="absolute w-full h-full bg-black opacity-40"></div>
      <div className="absolute text-white text-center flex flex-col justify-center items-center gap-5" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}>
        <h1 className=" font-bold text-2xl">Connexion</h1>
        <p className="text-lg">Heureux de vous revoir ! Accédez à vos projets et créations.</p>
      </div>
    </div>
  );
};

export const HeroReinitialiser = () => {
    return (
    <div className="relative h-70 bg-[url('/image/hero.jpg')] bg-cover bg-center bg-no-repeat">
      <div className="absolute w-full h-full bg-black opacity-40"></div>
      <div className="absolute text-white text-center flex flex-col justify-center items-center gap-5" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}>
        <h1 className=" font-bold text-2xl">Réinitialisation</h1>
        <p className="text-lg">Réinitialiser le mot de passe</p>
      </div>
    </div>
  );
};


export const HeroMotDepasse = () => {
    return (
    <div className="relative h-70 bg-[url('/image/hero.jpg')] bg-cover bg-center bg-no-repeat">
      <div className="absolute w-full h-full bg-black opacity-40"></div>
      <div className="absolute text-white text-center flex flex-col justify-center items-center gap-5" style={{top: '50%', left: '50%', transform: 'translate(-50%, -50%)'}}>
        <h1 className=" font-bold text-2xl">Nouveau mot de passe</h1>
        <p className="text-lg">Créer un nouveau mot de passe</p>
      </div>
    </div>
  );
};



export default HeroSection;
