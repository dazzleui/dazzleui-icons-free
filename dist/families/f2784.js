import {createElement} from "react";
import {LinearFilmVideoSliders} from "../icons/LinearFilmVideoSliders.js";
const styles={linear:LinearFilmVideoSliders};
function Sliders({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Sliders};
