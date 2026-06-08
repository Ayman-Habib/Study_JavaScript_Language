export const getArchitects = () => {
  const architects = Array.from(document.getElementsByTagName('a'));
  const nonArchitects = Array.from(document.getElementsByTagName('span'));
  return [architects, nonArchitects];
};

export const getClassical = () => {
  const [architects] = getArchitects();
  const classical = architects.filter(
    (el) => el.classList && el.classList.contains('classical'),
  );
  const nonClassical = architects.filter(
    (el) => !(el.classList && el.classList.contains('classical')),
  );
  return [classical, nonClassical];
};

export const getActive = () => {
  const [classical] = getClassical();
  const active = classical.filter(
    (el) => el.classList && el.classList.contains('active'),
  );
  const nonActive = classical.filter(
    (el) => !(el.classList && el.classList.contains('active')),
  );
  return [active, nonActive];
};

export const getBonannoPisano = () => {
  const [activeClassical] = getActive();
  const bonanno = document.getElementById('BonannoPisano') || null;
  const remaining = activeClassical.filter((el) => el !== bonanno);
  return [bonanno, remaining];
};