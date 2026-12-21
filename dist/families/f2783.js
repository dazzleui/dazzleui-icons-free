import {createElement} from "react";
import {LinearFilmVideoSlidersUp} from "../icons/LinearFilmVideoSlidersUp.js";
const styles={linear:LinearFilmVideoSlidersUp};
function SlidersUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SlidersUp};
