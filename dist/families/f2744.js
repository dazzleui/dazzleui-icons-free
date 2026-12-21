import {createElement} from "react";
import {LinearFilmVideoCamcorder} from "../icons/LinearFilmVideoCamcorder.js";
const styles={linear:LinearFilmVideoCamcorder};
function Camcorder({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Camcorder};
