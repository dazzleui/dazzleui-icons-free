import {createElement} from "react";
import {LinearFilmVideoBoombox} from "../icons/LinearFilmVideoBoombox.js";
const styles={linear:LinearFilmVideoBoombox};
function Boombox({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Boombox};
