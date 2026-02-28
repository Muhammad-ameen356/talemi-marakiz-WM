import { SUPER_ADMIN, MARKIZ_NIGRAN, TEACHER, NIGRAN } from "routes";

const whoIsLoggedIn = (getRole, t) => {
  const accessibleFor = {
    1: NIGRAN,
    2: TEACHER,
    3: MARKIZ_NIGRAN,
    4: SUPER_ADMIN,
  };

  const genericRole = accessibleFor[getRole];
  return genericRole(t);
};

export default whoIsLoggedIn;
