import {createElement} from "react";
import {LinearFilmVideoClarinet} from "../icons/LinearFilmVideoClarinet.js";
const styles={linear:LinearFilmVideoClarinet};
function Clarinet({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Clarinet};
