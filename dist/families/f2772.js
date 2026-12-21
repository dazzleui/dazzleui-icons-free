import {createElement} from "react";
import {LinearFilmVideoFrame} from "../icons/LinearFilmVideoFrame.js";
const styles={linear:LinearFilmVideoFrame};
function Frame({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Frame};
