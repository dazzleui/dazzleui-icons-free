import {createElement} from "react";
import {LinearFilmVideoFilmAlt} from "../icons/LinearFilmVideoFilmAlt.js";
const styles={linear:LinearFilmVideoFilmAlt};
function FilmAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {FilmAlt};
