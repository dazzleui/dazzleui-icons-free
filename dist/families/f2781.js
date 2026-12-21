import {createElement} from "react";
import {LinearFilmVideoScreencast} from "../icons/LinearFilmVideoScreencast.js";
const styles={linear:LinearFilmVideoScreencast};
function Screencast({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Screencast};
