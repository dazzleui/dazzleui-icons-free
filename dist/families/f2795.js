import {createElement} from "react";
import {LinearFilmVideoVideoArrowUpRight} from "../icons/LinearFilmVideoVideoArrowUpRight.js";
const styles={linear:LinearFilmVideoVideoArrowUpRight};
function VideoArrowUpRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VideoArrowUpRight};
