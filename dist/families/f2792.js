import {createElement} from "react";
import {LinearFilmVideoStarSharp} from "../icons/LinearFilmVideoStarSharp.js";
const styles={linear:LinearFilmVideoStarSharp};
function StarSharp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {StarSharp};
