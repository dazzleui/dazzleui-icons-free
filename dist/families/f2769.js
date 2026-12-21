import {createElement} from "react";
import {LinearFilmVideoFilmSlash} from "../icons/LinearFilmVideoFilmSlash.js";
const styles={linear:LinearFilmVideoFilmSlash};
function FilmSlash({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FilmSlash};
