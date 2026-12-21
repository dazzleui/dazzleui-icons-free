import {createElement} from "react";
import {LinearFilmVideoCircle} from "../icons/LinearFilmVideoCircle.js";
const styles={linear:LinearFilmVideoCircle};
function Circle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Circle};
