import {createElement} from "react";
import {LinearFilmVideoCctv} from "../icons/LinearFilmVideoCctv.js";
const styles={linear:LinearFilmVideoCctv};
function Cctv({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Cctv};
