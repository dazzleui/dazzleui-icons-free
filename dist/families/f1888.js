import {createElement} from "react";
import {LinearArrowsShuffle} from "../icons/LinearArrowsShuffle.js";
const styles={linear:LinearArrowsShuffle};
function Shuffle({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Shuffle};
