import {createElement} from "react";
import {LinearFilmVideoSlidersSimple} from "../icons/LinearFilmVideoSlidersSimple.js";
const styles={linear:LinearFilmVideoSlidersSimple};
function SlidersSimple({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SlidersSimple};
