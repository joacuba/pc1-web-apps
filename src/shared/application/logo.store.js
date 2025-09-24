import {LogoApi} from "../infrastructure/logo-api.js";

const logo = new LogoApi(import.meta.env.VITE_WHITE_HOUSE_URL);

export default logo;