import { useEffect, useState } from "react";

/* Texte qui s'écrit, reste affiché, s'efface, puis passe au suivant. */
export default function TypedRole({ roles, typeSpeed = 70, deleteSpeed = 35, hold = 1800 }) {
  const [text, setText] = useState("");

  useEffect(() => {
    // Animation réduite : on affiche simplement le premier intitulé
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setText(roles[0]);
      return;
    }

    let i = 0;          // intitulé en cours
    let j = 0;          // nombre de lettres affichées
    let deleting = false;
    let timer;

    const step = () => {
      const word = roles[i];
      if (!deleting) {
        j += 1;
        setText(word.slice(0, j));
        if (j === word.length) {          // mot complet : pause avant d'effacer
          deleting = true;
          timer = setTimeout(step, hold);
          return;
        }
        timer = setTimeout(step, typeSpeed);
      } else {
        j -= 1;
        setText(word.slice(0, j));
        if (j === 0) {                    // mot effacé : on passe au suivant
          deleting = false;
          i = (i + 1) % roles.length;
          timer = setTimeout(step, 400);
          return;
        }
        timer = setTimeout(step, deleteSpeed);
      }
    };

    timer = setTimeout(step, 500);
    return () => clearTimeout(timer);
  }, [roles, typeSpeed, deleteSpeed, hold]);

  return (
    <>
      <span className="sr-only">{roles[0]}</span>
      <span aria-hidden="true">{text}</span>
      <span className="typed-cursor" aria-hidden="true" />
    </>
  );
}