import {createElement} from "react";
import {LinearFilmVideoVideoArrowDownLeft} from "../icons/LinearFilmVideoVideoArrowDownLeft.js";
const styles={linear:LinearFilmVideoVideoArrowDownLeft};
function VideoArrowDownLeft({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VideoArrowDownLeft};
