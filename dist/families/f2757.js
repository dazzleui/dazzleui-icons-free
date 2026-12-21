import {createElement} from "react";
import {LinearFilmVideoDialHigh} from "../icons/LinearFilmVideoDialHigh.js";
const styles={linear:LinearFilmVideoDialHigh};
function DialHigh({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {DialHigh};
