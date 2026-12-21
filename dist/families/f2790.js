import {createElement} from "react";
import {LinearFilmVideoSquareSliders} from "../icons/LinearFilmVideoSquareSliders.js";
const styles={linear:LinearFilmVideoSquareSliders};
function SquareSliders({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {SquareSliders};
